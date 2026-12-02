# Soft-Body Physics Simulation

A weekend experiment: how close to real cloth can you get with nothing but points and sticks? I was curious how games make flags and capes move, so I wrote a small cloth simulator in C++ with SFML. Try it:

```slot
demo
```

The demo above is a JavaScript port of the same rules, so it runs right in the page. The original is a desktop program; the code is on [GitHub](https://github.com/rstdfisg/soft-body).

## How to play

- **Push**: drag across the cloth and the points near the cursor get pushed away from it, like a gust of wind.
- **Cut**: switch to cut mode (or right-drag with a mouse) and the sticks under the cursor snap.
- **Tear**: cut enough and pieces fall away; anything that drops far below the view tears loose.
- **Reset**: start again with a fresh sheet.

## How it works

### Cloth is just points and sticks

The cloth is a grid of points. Each point is joined to its neighbours to the left and above by a stick of fixed length, and every tenth point on the top row is pinned in place. There is no fabric model, no springs, no stiffness constants: the look of cloth comes entirely from gravity pulling the points down and the sticks holding them together.

### Verlet integration: no velocity needed

Most simple physics code stores each point's position and velocity. **Verlet integration** stores the current position and the previous one instead. The velocity is just their difference, so each step is:

```cpp
float decayCoff = (1.0f - drag);
sf::Vector2f newPos = pos + (pos - prevPos) * decayCoff + a * decayCoff * dt * dt;

prevPos = pos;
pos = newPos;
```

This is simple and very stable, and it makes interaction easy. Moving a point by hand automatically gives it the right velocity on the next step, and the push tool works by nudging only `prevPos`, which gives the point a kick without teleporting it.

### Sticks: put the length back

After the points move, each stick is probably too long or too short. The fix is direct: measure the stick, then move its two ends along the stick until it is back to its rest length, half the correction each. If one end is pinned, the other end takes the whole correction:

```cpp
sf::Vector2f diffvec = pos1 - pos2;
float distance = Vector2length<float>(diffvec);
float diffFactor = (length - distance) / distance;

// Both ends free: split the correction evenly
sf::Vector2f offset = diffvec * diffFactor * 0.5f;
node1.setPosition(pos1.x + offset.x, pos1.y + offset.y);
node2.setPosition(pos2.x - offset.x, pos2.y - offset.y);
```

Each frame does this once for every stick. A single pass does not fully fix every length, because correcting one stick disturbs its neighbours, so the cloth stretches a little under its own weight. Running more passes per frame makes it stiffer. One pass is cheap and looks soft and fabric-like, which is the trade-off this project goes for.

## Further reading

- T. Jakobsen, "Advanced Character Physics," Game Developers Conference (2001). The classic write-up of using Verlet integration and stick constraints for cloth and ragdolls in games.
- L. Verlet, "Computer 'Experiments' on Classical Fluids. I. Thermodynamical Properties of Lennard-Jones Molecules," *Phys. Rev.* **159**, 98 (1967). The original Verlet integration paper, written for molecular dynamics. [doi:10.1103/PhysRev.159.98](https://doi.org/10.1103/PhysRev.159.98)

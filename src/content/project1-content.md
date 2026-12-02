# Vortex Formation in Rotating Bose-Einstein Condensates

```slot
animation
```

Spin a cloud of atoms cooled to a fraction of a degree above absolute zero, and it does not swirl like water in a bucket. Instead it grows tiny, identical whirlpools, called **quantized vortices**, that drift inward and lock into a near-perfect triangular lattice. This project is a GPU-accelerated solver that simulates that whole process, from the first vortex to the final lattice.

## What is a Bose-Einstein condensate?

Atoms behave like waves, and the colder they get, the longer that wave becomes. Cool a dilute gas of certain atoms to a few hundred **billionths** of a degree above absolute zero, and the waves of neighbouring atoms start to overlap. At that point almost every atom falls into the same lowest-energy quantum state, and the whole cloud acts as **one giant matter wave**. That state of matter is a **Bose-Einstein condensate** (BEC).

It was predicted by Bose and Einstein in the 1920s but only created in 1995, by groups in Colorado and at MIT. The achievement won the 2001 Nobel Prize in Physics.

A BEC is also a **superfluid**: it flows with no viscosity at all, so once it moves, nothing inside it slows it down.

## Why does rotation create vortices?

Rotate a bucket of water and, after a moment, the whole bucket of water turns with it like a solid body. A superfluid cannot do that. Because the condensate is a single wave, its flow is tied to the **phase** of that wave, and going once around any loop the phase can only change by a whole number of full turns ($2\pi$, $4\pi$, ...). Rotation is therefore **quantized**: the fluid can only carry angular momentum in fixed packets.

The way it does this is by forming vortices:

- Each vortex is a thin line where the density drops to **zero**, with the phase of the wave winding once around it.
- Every vortex carries exactly the same amount of circulation, $h/m$, where $h$ is Planck's constant and $m$ the atom's mass.
- Spin faster and you get **more** vortices, not bigger ones: their number grows in proportion to the rotation speed.
- Vortices repel each other, so they settle into a **triangular lattice**, the same pattern as the magnetic flux vortices in type-II superconductors, where it is called an Abrikosov lattice.

The same physics shows up far from the lab, in superfluid helium and, it is thought, inside neutron stars, where vortices in the stars' superfluid interior are linked to sudden jumps in their spin.

## Why simulate it?

Seeing this in an experiment was a major achievement. The first condensates needed ultra-high vacuum, several stages of laser cooling and evaporative cooling, and years of work to build and tune the apparatus. Vortices in a stirred condensate were first observed in 2000, and large vortex lattices in 2001.

Even then, watching vortices **form** is hard. The cloud is tiny, so to take a picture it is released and allowed to expand, then imaged with a laser, which destroys it. Every image is a separate run of the experiment, and the phase of the wave, the clearest signature of a vortex, is not directly visible at all.

A simulation has none of those limits. It can follow a single condensate continuously, show the density and the phase at every moment, and answer questions that are hard to ask in the lab:

- Where do the first vortices appear, and how do they get into the cloud?
- How long does it take for a disordered tangle to settle into a lattice?
- How does energy loss to the surroundings shape that process?

## The model

A condensate is described by a single complex wave function $\psi(\mathbf{r}, t)$: its magnitude squared $|\psi|^2$ is the density of atoms, and its phase sets how the fluid flows. Its evolution follows the **Gross-Pitaevskii equation** (GPE), written here in the frame that rotates with the trap and with a damping term added:

$$
(i - \gamma)\frac{\partial \psi}{\partial t} = \left[-\frac{1}{2}\nabla^2 + V(\mathbf{r}) + g|\psi|^2 - \Omega L_z\right]\psi
$$

Each term has a plain meaning:

- $-\frac{1}{2}\nabla^2$ is the **kinetic energy**: the wave's tendency to spread out.
- $V(\mathbf{r}) = \frac{1}{2}(\omega_x^2 x^2 + \omega_y^2 y^2)$ is the **trap**, a slightly elongated bowl made of magnetic or laser fields that holds the atoms. The small asymmetry is what lets the rotating trap stir the cloud.
- $g|\psi|^2$ is the **interaction** between atoms: they repel each other, more strongly where the cloud is denser.
- $-\Omega L_z$ comes from working in the **rotating frame**, with $\Omega$ the rotation speed and $L_z$ the angular momentum.
- $\gamma$ is a small **damping** factor. A real condensate sits in a thin cloud of uncondensed, thermal atoms that slowly drains energy out of it; $\gamma$ models that loss, which is what lets the vortices settle into the lowest-energy lattice instead of moving around forever.

## How the solver works

### Split-step Fourier method

The kinetic energy is simple in momentum space, while the trap and interaction are simple in position space. The **split-step Fourier** method uses that: each time step alternates between the two, using fast Fourier transforms (FFTs) to switch between them. In symmetric (Strang) form it is accurate to second order in the time step:

$$
\psi(t+\Delta t) \approx e^{\hat{K}\Delta t/(2(i-\gamma))}\, e^{\hat{V}\Delta t/(i-\gamma)}\, e^{\hat{K}\Delta t/(2(i-\gamma))}\, \psi(t)
$$

Because derivatives are computed in Fourier space, the method is very accurate for smooth waves, and FFTs are exactly the kind of work GPUs do well.

### Rotation, split by direction

The rotation term mixes position and momentum ($L_z = x p_y - y p_x$), so it cannot be handled in one Fourier step. The solver splits it by direction: one step treats the $x$ part, where $y$ is just a number and the term is diagonal in $k_x$, and another treats the $y$ part:

$$
\hat{U}_x = \exp\left[\frac{\Delta t}{4(i-\gamma)}\left(k_x^2 + 2\Omega y k_x\right)\right]
\qquad
\hat{U}_y = \exp\left[\frac{\Delta t}{4(i-\gamma)}\left(k_y^2 - 2\Omega x k_y\right)\right]
$$

The trap and interaction step is applied in position space:

$$
\hat{V} = \exp\left[\frac{\Delta t}{i-\gamma}\left(V(\mathbf{r}) + g|\psi|^2\right)\right]
$$

### Handling the damping consistently

The key choice is to put the damping **inside the complex factor** $1/(i-\gamma)$ of every step (kinetic, rotation, trap, and interaction), instead of applying it as a separate correction afterwards. That way all parts of the energy decay at the same physical rate, and the scheme stays stable even for small $\gamma$ over long runs.

### Running on the GPU

The GPU version uses **CuPy**, which runs NumPy-style array code on NVIDIA GPUs. All the heavy work (four FFTs per time step and element-wise updates of the wave function) stays on the GPU, so large grids and long runs become practical.

## Results

```slot
timeline
```

> **To be added:** snapshots of the density and the phase at several moments, from the first vortices at the edge of the cloud to the final lattice. In the phase plots each vortex shows up as a point where all the colours of the colour wheel meet.

> **To be added:** the number of vortices over time (nucleation, growth, and a steady lattice) and the energy over time, which should fall steadily as the damping removes energy.

### Performance

```slot
benchmark
```

## Code

The source is on [GitHub](https://github.com/rstdfisg/simpleBECModel):

- **SteadyStateModel.py** — ground state solver via gradient descent
- **TimeEvolutionModel.py** — CPU dynamics solver
- **TimeEvolutionModel_gpu.py** — GPU-accelerated dynamics solver
- **main.py** — simulation interface
- **util.py** — visualization utilities

## References

**The first condensates**

1. M. H. Anderson, J. R. Ensher, M. R. Matthews, C. E. Wieman, and E. A. Cornell, "Observation of Bose-Einstein Condensation in a Dilute Atomic Vapor," *Science* **269**, 198 (1995). [doi:10.1126/science.269.5221.198](https://doi.org/10.1126/science.269.5221.198)
2. K. B. Davis, M.-O. Mewes, M. R. Andrews, N. J. van Druten, D. S. Durfee, D. M. Kurn, and W. Ketterle, "Bose-Einstein Condensation in a Gas of Sodium Atoms," *Phys. Rev. Lett.* **75**, 3969 (1995). [doi:10.1103/PhysRevLett.75.3969](https://doi.org/10.1103/PhysRevLett.75.3969)

**Vortices and vortex lattices in experiments**

3. K. W. Madison, F. Chevy, W. Wohlleben, and J. Dalibard, "Vortex Formation in a Stirred Bose-Einstein Condensate," *Phys. Rev. Lett.* **84**, 806 (2000). [doi:10.1103/PhysRevLett.84.806](https://doi.org/10.1103/PhysRevLett.84.806)
4. J. R. Abo-Shaeer, C. Raman, J. M. Vogels, and W. Ketterle, "Observation of Vortex Lattices in Bose-Einstein Condensates," *Science* **292**, 476 (2001). [doi:10.1126/science.1060182](https://doi.org/10.1126/science.1060182)

**Damping and vortex lattice formation in the GPE**

5. S. Choi, S. A. Morgan, and K. Burnett, "Phenomenological damping in trapped atomic Bose-Einstein condensates," *Phys. Rev. A* **57**, 4057 (1998). [doi:10.1103/PhysRevA.57.4057](https://doi.org/10.1103/PhysRevA.57.4057)
6. M. Tsubota, K. Kasamatsu, and M. Ueda, "Vortex lattice formation in a rotating Bose-Einstein condensate," *Phys. Rev. A* **65**, 023603 (2002). [doi:10.1103/PhysRevA.65.023603](https://doi.org/10.1103/PhysRevA.65.023603)

**Numerical methods**

7. W. Bao, D. Jaksch, and P. A. Markowich, "Numerical solution of the Gross–Pitaevskii equation for Bose–Einstein condensation," *J. Comput. Phys.* **187**, 318 (2003). [doi:10.1016/S0021-9991(03)00102-5](https://doi.org/10.1016/S0021-9991(03)00102-5)
8. W. Bao and H. Wang, "An efficient and spectrally accurate numerical method for computing dynamics of rotating Bose–Einstein condensates," *J. Comput. Phys.* **217**, 612 (2006). [doi:10.1016/j.jcp.2006.01.020](https://doi.org/10.1016/j.jcp.2006.01.020)

**Review**

9. A. L. Fetter, "Rotating trapped Bose-Einstein condensates," *Rev. Mod. Phys.* **81**, 647 (2009). [doi:10.1103/RevModPhys.81.647](https://doi.org/10.1103/RevModPhys.81.647)

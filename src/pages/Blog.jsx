import React from 'react';
import Header from '../components/Myheader';

function Blog() {
  return (
    <div className={`bg-transparent flex flex-col items-center max-w-7xl overflow-hidden`}>
      <div className="h-12 sm:h-48 w-fit invisible"> </div>
      <Header subPage={true}></Header>
      <div className="flex justify-center w-full px-4">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold mt-4 mb-4 text-primary-text">The Art of Doing Nothing</h1>
          <p className="text-lg sm:text-xl text-secondary-text mb-4">
            In a world that constantly demands our attention, the art of doing nothing has become a lost practice. We are always connected, always available, and always busy. But what if we took a moment to simply be?
          </p>
          <p className="text-lg sm:text-xl text-secondary-text mb-4">
            Doing nothing is not about being lazy or unproductive. It's about giving your mind a chance to rest and recharge. It's about allowing yourself to be present in the moment, without any distractions. When you do nothing, you create space for new ideas to emerge and for your creativity to flourish.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mt-6 mb-4 text-primary-text">The Benefits of Unplugging</h2>
          <p className="text-lg sm:text-xl text-secondary-text mb-4">
            Unplugging from technology is a crucial part of doing nothing. When you're constantly checking your phone or email, your mind is never truly at rest. By taking a break from your devices, you can reduce stress, improve your focus, and increase your overall well-being.
          </p>
          <p className="text-lg sm:text-xl text-secondary-text mb-4">
            Start with small steps. Set aside 15 minutes each day to do nothing. Find a quiet place where you won't be disturbed, and simply sit. You might be surprised at how difficult it is at first, but with practice, you'll find that it becomes easier and more enjoyable.
          </p>
          
        </div>
      </div>
    </div>
  );
}

export default Blog;

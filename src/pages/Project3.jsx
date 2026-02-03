import React from 'react';
import Header from '../components/Myheader';
import MarkdownReader from '../components/MarkdownReader';
// import markdownContent from '../content/project3-content.md?raw';

function Project3() {
  return (
    <div className={`bg-transparent flex flex-col items-center max-w-7xl overflow-hidden`}>
      <div className="h-14 sm:h-48 w-fit invisible"> </div>
      <Header subPage={true}></Header>
      <MarkdownReader content={markdownContent} />
    </div>
  );
}

export default Project3;

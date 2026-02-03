import React from 'react';
import Header from '../components/Myheader';
import MarkdownReader from '../components/MarkdownReader';
import markdownContent from '../content/project1-content.md?raw';

function Project1() {
  return (
    <div className={`bg-transparent flex flex-col items-center w-full max-w-7xl mx-auto`}>
      <div className="h-14 sm:h-48 w-fit invisible"> </div>
      <Header subPage={true}></Header>
      <div className="w-full">
        <MarkdownReader content={markdownContent} />
      </div>
    </div>
  );
}

export default Project1;

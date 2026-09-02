export function PostOne() {
return (
<div id="PostContainer" className="w-full flex flex-row justify-center">
        <div id="Post" className="flex flex-col w-1/2 h-full">
          <div id="Title" className="flex w-full h-full justify-center items-center align-center text-center flex-col">
            <h1 className="text-center font-bold">The First of Many</h1>
            <p className="text-center">04 / 06 / 2026</p>
          </div>
          <p className="flex w-full h-full italic font-bold text-center">
 
            I've spent a long time wishing i had a place to express my thoughts and boast about my life. I’m not one to enjoy boasting in person. it feels like a poor reflection onto my character and rude to those who may also have interesting things in their own life. {/**<img src="./file.svg" height={100} width={75} className="float-right m-5"></img>**/}
            This, however, seems to have backfired to the point at which i feel i never talk about myself and i take no time to appreciate what ive done and what ive learned. And god damn it, i’m gonna boast my ass off! I think i’m an interesting person,
            and i’m gonna shove it down every persons throat! (if they choose to read that is.)

          </p>
        </div>
        <div id="PostImage" className="flex w-1/4 sickexplosion"></div>
      </div>
);
}
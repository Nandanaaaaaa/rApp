//import { MouseEvent } from "react";
//{items:string[] heading:string}
interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

import { useState } from "react";

function ListGroup({ items, heading, onSelectItem }: Props) {
  /*let items = [
    "new york",
    "san francisco",
    "chicago",
    "los angeles",
    "seattle",
  ];*/

  //state hook
  const [selectedIndex, setSelectedIndex] = useState(-1); //const arr=useState(-1);
  //arr[0] selectedIndex
  //arr[1] updater function

  //event handler
  //const handleClick = (event: MouseEvent) => console.log(event);
  //items = [];

  //const message = items.length === 0 ? <p>no items found</p> : null;
  //const getMessage = () => {
  // // return;
  //};

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 ? <p>no items found</p> : null}
      {items.length === 0 && <p>no items found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            } //"list-group-item active"
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }} //{handleClick} not calling the function, just passing the reference
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
export default ListGroup;

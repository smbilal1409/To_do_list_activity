import React,{useState} from "react";
function Mylist(){
    const[list,setlist]=useState([])
    function addwork(){
        let newwork=document.getElementById("mywork").value;
        if(newwork.trim()!==""){
            setlist([...list,newwork]);
        document.getElementById("mywork").value=""
        }
        
    }
    function Removediv(index){
        let newlist=list.filter((_,i)=>i!==index)
        setlist(newlist);
    }
    function moveup(index){
        if(index>0){
let updatedlist=[...list];
let temp=updatedlist[index];
updatedlist[index]=updatedlist[index-1];
updatedlist[index-1]=temp;
setlist(updatedlist);
        }
    }
    function movedown(index){
if(index<list.length){
let updatedlist=[...list];
let temp=updatedlist[index];
updatedlist[index]=updatedlist[index+1];
updatedlist[index+1]=temp;
setlist(updatedlist);
        }
    }
    return(
        <div className="container">
            <div className="cont">
            <h1>To Do List</h1>
            <div className="boxii">
            <input type="text" id="mywork" placeholder="enter your work"/>
            <button onClick={addwork}>Add work</button>
            </div>
                {list.map((element,index)=>
                <div className="thisbox">
                <div className="box" key={index}> <div className="work">{element}</div>
                <div className="itis">
                    <button className="but" key={index} onClick={()=>Removediv(index)} >Delete</button>
                <button className="but" onClick={()=>moveup(index)}>👆</button>
                <button className="but"  onClick={()=>movedown(index)}>👇</button>
                </div>
                </div>
                </div>
                
                )}
           
            </div>
        </div>
    );
}
export default Mylist;
import React from 'react';
import { Button } from 'react-bootstrap';

export default function App() {

 const style = {
  color: "#1a1a1a",
  fontSize: 18,
  fontFamily: "Segoe UI",
  fontWeight: "bold",
  backgroundColor: "#a5c2f0ff",
  border: "1px solid #bcd3ff",
  borderRadius: "10px",
  width: "150px",   
  height: "40px",  
  display: "flex",         
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  cursor: "pointer"
};


  const handleClick = (e) => {
  alert(`Hey you have Clicked : ${e.target.id}`);
  };

  return (
  <>
 <h3>Refresh here to see your Changes</h3><br/>

  <div className="container-div" onClick={handleClick} style={{margin:'2%'}}>

  <div id="div_element_1">I am Div</div><br/>

  <span id="span_element_1">I am Span</span><br/><br/>

  <Button id="button_element_1">I am Button</Button><br/><br/>

  <a href='#/' id="link_element_1">I am Link</a><br/><br/>

  <div style={style} id="div_element_2">I am Div</div><br/><br/>

  <span style={style} id="span_element_2">I am Span</span><br/><br/>

  <Button style={style} id="button_element_2">I am Button</Button><br/><br/>

  <a href='#/' style={style} id="link_element_2">I am Link</a><br/><br/>

 </div>

  </>
  );
}
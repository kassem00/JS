let first = () => {
  console.log("wtf_1");
  seconed();
}
let seconed = () => {
  console.log("wtf_2");
  thered()
}
let thered = () => {
  console.log("wtf_3");
}

first()
 

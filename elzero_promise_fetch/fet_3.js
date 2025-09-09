fetch("https://api.github.com/users/kassem00/repos")
  .then((result) => {
    console.log(result);
    let myData = result.json();
    console.log(myData);
    return myData;
  })
  .then((full) => {
    console.log(full);
  });

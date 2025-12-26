
const day = document.getElementById("backend_data")
fetch("http://127.0.0.1:8000/")
.then((res)=> res.json()) 
.then((data)=> {
    // console.log(data)
    day.textContent=JSON.stringify(data); 
 })


// const day = document.getElementById("backend_data");
// fetch("http://127.0.0.1:8000/")
//   .then(res => {
//     if (!res.ok) throw new Error('Network error');
//     return res.json();
//   })
//   .then(data => {
//     console.log(data);  
//     day.textContent = JSON.stringify(data); 
//   })
//   .catch(err => console.error('Fetch error:', err));
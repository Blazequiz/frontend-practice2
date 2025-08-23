const images = document.querySelectorAll(".fruits-list img")
console.log(images);

const onEntry = (entries, observer) => {
  console.log(entries);
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("appear");
    } else {
      entry.target.classList.remove("appear");
    }
  })
}

const options = {
  treeShold: 1,
}




// create 
const io = new IntersectionObserver(onEntry, options)

images.forEach( img => io.observe(img))
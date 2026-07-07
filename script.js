const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showmoreBtn = document.getElementById("show-more-btn");
let accessKey = "Iup5jdNbKhuNtbfmLOy03ocNQ_ymFAOkAgdo880a9qY";
let page = 1;
let keyword = "";
async function searchImages() {
    let url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;
    let response = await fetch(url);
    let data = await response.json();
    let results = data.results;
    results.forEach((result) =>{
        let image = document.createElement("img");
        image.src = result.urls.small;

        let imageLink = document.createElement("a");
        imageLink.href = result.links.html;
        imageLink.target = "_blank";

        imageLink.appendChild(image);
        searchResult.appendChild(imageLink);
        showmoreBtn.style.display = "block";

    })
    // console.log(data);
}
searchForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    page = 1;
    keyword = searchBox.value;
    searchResult.innerHTML = "";
    searchImages();
})
showmoreBtn.addEventListener("click", ()=>{
    page++;
    searchImages();
})
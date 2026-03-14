let text = document.querySelector("#text");
let post = document.querySelector("#post");
let list = document.querySelector("#list");
let postcount = document.querySelector(".postcount");

let texts = [];

let saved = localStorage.getItem("posts");
if (saved) {
    texts = JSON.parse(saved);
}

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(texts));
}

function render() {
    list.innerHTML = "";

    for (let i = 0; i < texts.length; i++) {
        let li = document.createElement("li");
        let like = document.createElement("button");
        let edit = document.createElement("button");
        let delite = document.createElement("button");

        li.textContent = texts[i].text;
        like.textContent = "💛" + texts[i].likes;
        edit.textContent = "編集";
        delite.textContent = "削除";

        li.appendChild(like);
        li.appendChild(edit);
        li.appendChild(delite);
        list.appendChild(li);

        delite.addEventListener("click", function () {
            texts.splice(i, 1);
            savePosts();
            render();
        });

        edit.addEventListener("click", function () {
            text.value = texts[i].text;
            texts.splice(i, 1);
            savePosts();
            render();
        });

        like.addEventListener("click", function () {
            texts[i].likes++;
            savePosts();
            render();
        });
    }

    postcount.textContent = "投稿数：" + texts.length;
}

function addPost() {
    let value = text.value.trim();

    if (value === "") {
        return;
    }

    texts.push({
        text: value,
        likes: 0
    });

    savePosts();
    text.value = "";
    render();
}

post.addEventListener("click", addPost);

text.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addPost();
    }
});

render();
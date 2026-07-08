import Raty from "raty-js";

document.addEventListener("turbo:load", () => {
  const postElem = document.querySelector("#post_raty");

  if (postElem) {
    new Raty(postElem, {
      scoreName: "book[score]",
      starOn: postElem.dataset.starOn,
      starOff: postElem.dataset.starOff,
      starHalf: postElem.dataset.starHalf,
    }).init();
  }

  const showElem = document.querySelector("#show_star");

  if (showElem) {
    new Raty(showElem, {
      readOnly: true,
      score: Number(showElem.dataset.score),
      starOn: showElem.dataset.starOn,
      starOff: showElem.dataset.starOff,
      starHalf: showElem.dataset.starHalf,
    }).init();
  }

  // const bookId = document.querySelector("#get_book_id");
  // console.log(bookId.dataset.id);
  // const bookData = JSON.parse(bookId.dataset.id);
  const indexStar = document.querySelectorAll("#index_star");

  if (indexStar) {
    indexStar.forEach((element) => {
      new Raty(element, {
        readOnly: true,
        score: Number(element.dataset.score),
        starOn: element.dataset.starOn,
        starOff: element.dataset.starOff,
        starHalf: element.dataset.starHalf,
      }).init();
    });
  }
});
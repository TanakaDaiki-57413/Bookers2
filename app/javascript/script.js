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
});
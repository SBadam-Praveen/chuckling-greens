/**
 * Per-crop images. Uses locally provided photos from the /pic directory
 * where available, falling back to stock photos for others.
 */
(function () {
  function px(id) {
    return (
      "https://images.pexels.com/photos/" +
      id +
      "/pexels-photo-" +
      id +
      ".jpeg?auto=compress&cs=tinysrgb&w=720&h=450&fit=crop"
    );
  }

  // Map of crop IDs to their local filenames in the /pic directory
  window.CROP_PHOTOS = {
    kohlrabi: "image.JPG",
    "pink-radish": "pic/pink_radish.JPG",
    "white-radish": "pic/white radish.JPG",
    mustard: "pic/mustard.JPG",
    fenugreek: "pic/fenugreek.JPG",
    "pak-choi": "pic/pak_choi.JPG",
    cauliflower: "pic/cauliflower.JPG",
    roselle: "pic/roselle.JPG",
    clover: "pic/clover.JPG",
    alfalfa: "pic/Alfalfa.JPG",
    peanuts: "pic/peanuts.JPG",
    turnip: "pic/Turnip.JPG",
    broccoli: "pic/Broccoli.JPG",
    cilantro: "pic/Cilantro.JPG",
    sunflower: "pic/Sunflower.JPG",
  };
})();

const photos = [
  {
    title: "午后微光",
    note: "笑起来像夏天一样明亮",
    url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "街角风铃",
    note: "风吹起发梢的那一秒",
    url: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "海边蓝调",
    note: "镜头里全是温柔",
    url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "黄昏日记",
    note: "落日把心动写进照片",
    url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  },
];

const galleryGrid = document.getElementById("galleryGrid");

photos.forEach((photo) => {
  const card = document.createElement("article");
  card.className = "photo-card";

  card.innerHTML = `
    <img src="${photo.url}" alt="${photo.title}" loading="lazy" />
    <div class="meta">
      <h3>${photo.title}</h3>
      <p>${photo.note}</p>
    </div>
  `;

  galleryGrid.appendChild(card);
});

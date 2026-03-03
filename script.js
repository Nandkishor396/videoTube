const videos = [
    {title: "Learn HTML in 10 Minutes", channel: "Code Academy" , img: "https://picsum.photos/300/200"},
    {title: "Bootstrap Crash Course", channel: "Web Dev" , img: "https://picsum.photos/300/201"},
    {title: "JavaScript Full Course", channel: "Tech World" , img: "https://picsum.photos/300/202"},
    {title: "Node.js Tutorial", channel: "Backend Pro" , img: "https://picsum.photos/300/203"},
    {title: "React for Beginners", channel: "Frontend Master" , img: "https://picsum.photos/300/204"},
    {title: "CSS Flexbox Guide", channel: "Design Hub" , img: "https://picsum.photos/300/205"},
    {title: "Python", channel: "Tech World" , img: "https://picsum.photos/300/206"},
    {title: "Express js", channel: "Backend Pro" , img: "https://picsum.photos/300/207"},
    {title: "Angular for Beginners", channel: "Frontend Master" , img: "https://picsum.photos/300/208"},
    {title: "CSS Guide", channel: "Design Hub" , img: "https://picsum.photos/300/209" },
];

const container = document.getElementById("videoContainer");

videos.forEach(vid => {
    container.innerHTML += `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4 ">
            <div class="video-card">
                <img src="${vid.img}" alt="thumbnail" class="nk-1">
                <div class="video-title">${vid.title}</div>
                <div class="channel-name">${vid.channel}</div>
            </div>
        </div>
    `;
});
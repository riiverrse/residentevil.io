
const games = [
    {
        number: "GAME 01 / 09",
        title: "RESIDENT EVIL 0",
        shortTitle: "RESIDENT EVIL 0",
        year: "2002",
        image: "re0.jpg",
        description: "Discover the events that started the nightmare.",
        story: "Set before the original Resident Evil, the story follows rookie police officer Rebecca Chambers and escaped convict Billy Coen as they investigate a series of strange murders and uncover the secrets behind the Umbrella Corporation.",
        characters: "Rebecca Chambers, Billy Coen, James Marcus, Albert Wesker.",
        information: "Original release: 2002. HD Remaster: 2016. A survival horror prequel featuring two playable protagonists and a partner-switching system.",
        youtubeUrl: "https://youtu.be/tffrh6JMptM?si=thivj9YWtpKn0kUy"
    },
    {
        number: "GAME 02 / 09",
        title: "RESIDENT EVIL 2",
        shortTitle: "RESIDENT EVIL 2 REMAKE",
        year: "2019",
        image: "re2.jpeg",
        description: "Raccoon City has fallen. Escape the nightmare.",
        story: "A deadly outbreak spreads through Raccoon City. Rookie police officer Leon S. Kennedy and college student Claire Redfield fight to survive while searching for answers behind the disaster.",
        characters: "Leon S. Kennedy, Claire Redfield, Ada Wong, Sherry Birkin, William Birkin.",
        information: "Release: 2019. A complete remake of Resident Evil 2, featuring over-the-shoulder gameplay, reimagined environments, and terrifying encounters.",
        youtubeUrl: "https://youtu.be/jdlvKQjTuLo?si=f6NLUIj6O77oeXSt"
    },
    {
        number: "GAME 03 / 09",
        title: "RESIDENT EVIL 3",
        shortTitle: "RESIDENT EVIL 3 REMAKE",
        year: "2020",
        image: "re3.jpeg",
        description: "One woman. One city. One relentless pursuer.",
        story: "Jill Valentine attempts to escape Raccoon City as the T-virus outbreak consumes the city. A deadly bioweapon known as Nemesis is sent to hunt down the remaining S.T.A.R.S. members.",
        characters: "Jill Valentine, Carlos Oliveira, Nikolai Zinoviev, Mikhail Victor, Nemesis.",
        information: "Release: 2020. A remake of Resident Evil 3: Nemesis, with fast-paced survival horror and an intense pursuit by Nemesis.",
        youtubeUrl: "https://youtu.be/xNjGFUaorYc?si=LR9xdMbZuKyE9yHG"
    },
    {
        number: "GAME 04 / 09",
        title: "RESIDENT EVIL 4",
        shortTitle: "RESIDENT EVIL 4 REMAKE",
        year: "2023",
        image: "re4.jpg",
        description: "A rescue mission becomes a fight for survival.",
        story: "Leon S. Kennedy is sent to a remote European village to rescue the President's daughter. He discovers a terrifying cult and a parasite that has transformed the villagers into violent enemies.",
        characters: "Leon S. Kennedy, Ashley Graham, Ada Wong, Luis Serra, Osmund Saddler.",
        information: "Release: 2023. A modern reimagining of Resident Evil 4, combining action, exploration, and survival horror.",
        youtubeUrl: "https://youtu.be/E69tKrfEQag?si=QPRvCKMfhLkahVLD"
    },
    {
        number: "GAME 05 / 09",
        title: "RESIDENT EVIL 5",
        shortTitle: "RESIDENT EVIL 5",
        year: "2009",
        image: "re5.jpg",
        description: "The truth behind the outbreak leads to Africa.",
        story: "Chris Redfield travels to Africa with BSAA agent Sheva Alomar to investigate a bioterrorism threat. Their mission reveals a conspiracy connected to Umbrella's past and Albert Wesker.",
        characters: "Chris Redfield, Sheva Alomar, Albert Wesker, Jill Valentine, Excella Gionne.",
        information: "Release: 2009. A co-op focused action-horror game that continues the story of Chris Redfield and the fight against bioterrorism.",
        youtubeUrl: "https://youtu.be/kJmwCygg0r0?si=t2XMKHgszhieNpDk"
    },
    {
        number: "GAME 06 / 09",
        title: "RESIDENT EVIL 6",
        shortTitle: "RESIDENT EVIL 6",
        year: "2012",
        image: "re6.jpg",
        description: "Four stories collide in a global bioterror nightmare.",
        story: "A new outbreak threatens the world. Multiple characters become involved in separate but connected campaigns as they uncover a conspiracy behind a devastating bioterror attack.",
        characters: "Leon S. Kennedy, Chris Redfield, Jake Muller, Sherry Birkin, Ada Wong, Helena Harper.",
        information: "Release: 2012. A large-scale action horror game featuring four connected campaigns and several playable characters.",
        youtubeUrl: "https://youtu.be/8SlXT8JtYSM?si=5CzhFmQ2r2r0Po0-"
    },
    {
        number: "GAME 07 / 09",
        title: "RESIDENT EVIL 7",
        shortTitle: "RESIDENT EVIL 7: BIOHAZARD",
        year: "2017",
        image: "re7.jpg",
        description: "Welcome to the Baker family home.",
        story: "Ethan Winters searches for his missing wife, Mia, at a remote Louisiana plantation. His search leads him to the Baker family and a horrifying mystery hidden inside their home.",
        characters: "Ethan Winters, Mia Winters, Jack Baker, Marguerite Baker, Lucas Baker, Eveline.",
        information: "Release: 2017. A first-person survival horror experience that returns the series to a darker, more intimate style.",
        youtubeUrl: "https://youtu.be/RgYqQsbKn6w?si=1TJAqDRYu8FzXJni"
    },
    {
        number: "GAME 08 / 09",
        title: "RESIDENT EVIL VILLAGE",
        shortTitle: "RESIDENT EVIL VILLAGE",
        year: "2021",
        image: "re8.jpg",
        description: "A quiet village hides a terrible secret.",
        story: "Ethan Winters is drawn into a mysterious European village after a devastating event tears his family apart. He must face its powerful rulers and uncover the truth behind the village's horrors.",
        characters: "Ethan Winters, Chris Redfield, Rosemary Winters, Mother Miranda, Lady Dimitrescu, Karl Heisenberg.",
        information: "Release: 2021. Also known as Resident Evil 8, this game continues Ethan Winters' story with exploration, combat, and gothic horror.",
        youtubeUrl: "https://youtu.be/CNpIfP4vtrE?si=gJZztd1lIBt7HZDf"
    },
    {
        number: "GAME 09 / 09",
        title: "RESIDENT EVIL REQUIEM",
        shortTitle: "RESIDENT EVIL 9: REQUIEM",
        year: "2026",
        image: "re9.jpg",
        description: "A new nightmare begins. The past refuses to stay buried.",
        story: "A new chapter in the Resident Evil series introduces FBI analyst Grace Ashcroft and brings Leon S. Kennedy into a new investigation connected to the horrors of the past.",
        characters: "Grace Ashcroft, Leon S. Kennedy.",
        information: "Release: 2026. Resident Evil Requiem is the ninth mainline entry in the series, bringing a new survival horror story and familiar faces into the nightmare.",
        youtubeUrl: "https://youtu.be/YoFXs6Ifna8?si=4HCzoC3gcc7REmWs"
    }
];

let currentGame = 0;

const carousel = document.getElementById("carousel");
const gameVideo = document.getElementById("gameVideo");
const videoPlaceholder = document.getElementById("videoPlaceholder");
const fullVideoLink = document.getElementById("fullVideoLink");
const videoError = document.getElementById("videoError");

function getYouTubeEmbedUrl(videoUrl) {
    if (!videoUrl.trim()) {
        return null;
    }

    let url;
    try {
        url = new URL(videoUrl);
    } catch {
        return null;
    }

    const host = url.hostname.toLowerCase();
    let videoId;

    if (host === "youtu.be") {
        videoId = url.pathname.split("/")[1];
    } else if (
        ["youtube.com", "www.youtube.com", "m.youtube.com",
            "music.youtube.com", "youtube-nocookie.com",
            "www.youtube-nocookie.com"].includes(host)
    ) {
        if (url.pathname === "/watch") {
            videoId = url.searchParams.get("v");
        } else {
            videoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
        }
    }

    if (!videoId || !/^[\w-]{11}$/.test(videoId)) {
        return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}`;
}

function updateGameVideo(game) {
    const videoUrl = game.youtubeUrl.trim();
    const embedUrl = getYouTubeEmbedUrl(videoUrl);

    gameVideo.title = `${game.shortTitle} video player`;
    gameVideo.hidden = !embedUrl;
    videoPlaceholder.hidden = Boolean(embedUrl);
    videoError.hidden = !videoUrl || Boolean(embedUrl);
    fullVideoLink.hidden = !embedUrl;

    if (embedUrl) {
        gameVideo.src = embedUrl;
        fullVideoLink.href = videoUrl;
    } else {
        gameVideo.removeAttribute("src");
        fullVideoLink.removeAttribute("href");
    }
}

function displayGame(index) {
    currentGame = (index + games.length) % games.length;

    const game = games[currentGame];

    const hero = document.querySelector(".hero");
    const heroContent = document.getElementById("heroContent");

    hero.style.setProperty(
        "--hero-image",
        `url("${game.image}")`
    );

    // Restart the hero text animation
    heroContent.style.animation = "none";
    void heroContent.offsetWidth;
    heroContent.style.animation = "appear 0.6s ease";

    document.getElementById("gameNumber").textContent = game.number;
    document.getElementById("gameTitle").textContent = game.title;
    document.getElementById("gameYear").textContent = game.year;
    document.getElementById("gameDescription").textContent = game.description;

    document.getElementById("detailsTitle").textContent = game.title;
    document.getElementById("gameStory").textContent = game.story;
    document.getElementById("gameCharacters").textContent = game.characters;
    document.getElementById("gameInformation").textContent = game.information;
    updateGameVideo(game);

    updateActiveCard();
}

function createCards() {
    carousel.innerHTML = "";

    games.forEach((game, index) => {
        const card = document.createElement("button");

        card.className = "game-card";
        card.type = "button";
        card.setAttribute("aria-label", `Select ${game.shortTitle}`);

        card.innerHTML = `
            <div class="card-image"
                 style="background-image: url('${game.image}')"></div>

            <div class="card-shade"></div>

            <div class="card-content">
                <span class="card-number">${game.number}</span>
                <h3>${game.shortTitle}</h3>
                <p>${game.year}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            displayGame(index);
        });

        carousel.appendChild(card);
    });

    updateActiveCard();
}

function updateActiveCard() {
    const cards = document.querySelectorAll(".game-card");

    cards.forEach((card, index) => {
        card.classList.toggle("active", index === currentGame);
        card.setAttribute(
            "aria-pressed",
            index === currentGame ? "true" : "false"
        );
    });
}

function nextGame() {
    displayGame(currentGame + 1);
    scrollActiveCardIntoView();
}

function previousGame() {
    displayGame(currentGame - 1);
    scrollActiveCardIntoView();
}

function scrollActiveCardIntoView() {
    const activeCard = document.querySelector(".game-card.active");

    if (activeCard) {
        activeCard.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
        });
    }
}

// HERO BUTTONS
document.getElementById("nextButton").addEventListener("click", nextGame);
document.getElementById("previousButton").addEventListener("click", previousGame);

// KEYBOARD CONTROLS
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        nextGame();
    }

    if (event.key === "ArrowLeft") {
        previousGame();
    }
});

// START WEBSITE
createCards();
displayGame(0);

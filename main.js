var root = document.querySelector(":root");
const notifications = document.querySelector(".notifications");
const notif = document.querySelector("#notifications");
const sidebar = document.querySelector(".sidebar");
// const sidebarBottom = document.querySelector(".sidebarBottom");
const navNotif = document.querySelector(".navRight .notif");
const middle = document.querySelector(".middle");
const messageMenu = document.querySelector("#messagesMenu");
const messageBox = document.querySelector(".message-box");
const messages = document.querySelector(".message-container");
const message = document.querySelectorAll(".message-container .message");
const messageSearchBar = document.querySelector(".message-box .search-bar");
const themesMenu = document.querySelector("#themesMenu");
const themeContainer = document.querySelector(".customize-theme");
const themeBottom = document.querySelector(".sidebarBottom #themeBottom");
const sizeSpan = document.querySelectorAll(".choose-size span");
const colorSpan = document.querySelectorAll(".choose-color span");
const bgDiv = document.querySelectorAll(".choose-bg div");
const story = document.querySelectorAll(".story");
const category = document.querySelectorAll(".message-box .category h5");

const removeActiveBg = () => {
  bgDiv.forEach((div) => {
    div.classList.remove("active");
  });
};

bgDiv.forEach((div) => {
  div.addEventListener("click", () => {
    removeActiveBg();
    div.classList.add("active");

    if (div.classList.contains("bg1")) {
      root.style.setProperty("--main", "hsl(0,0%,100%)");
      root.style.setProperty("--background-of-main", "hsl(0, 0%, 88%)");
      root.style.setProperty("--black-dark", "#111111");
      div.style.border = "2px solid var(--btn-color)";
    } else if (div.classList.contains("bg2")) {
      root.style.setProperty("--main", "hsl(252, 30%, 15%)");
      root.style.setProperty("--background-of-main", "hsl(252, 30%, 27%)");
      root.style.setProperty("--black-dark", "white");
      div.style.border = "2px solid white";
    } else if (div.classList.contains("bg3")) {
      root.style.setProperty("--main", "hsl(252, 30%, 8%)");
      root.style.setProperty("--background-of-main", "hsl(252, 30%, 20%)");
      root.style.setProperty("--black-dark", "white");
      div.style.border = "2px solid white";
    }
  });
});

navNotif.addEventListener("click", () => {
  if (window.innerWidth <= 720) {
    // Toggle sidebar visibility
    sidebar.style.display =
      sidebar.style.display === "none" || sidebar.style.display === ""
        ? "block"
        : "none";

    // Show notifications and match middle section width
    notifications.style.display = "flex";
    notifications.style.width = `${middle.offsetWidth}px`; // Use offsetWidth for full width including borders
  } else {
    // For larger screens, just show notifications without toggling sidebar
    notifications.style.display = "flex";
    notifications.style.width = `${middle.offsetWidth}px`;
  }
  middle.addEventListener("click", () => {
    notifications.style.display = "none";
    sidebar.style.display = "none";
  });
});

const menuItems = document.querySelectorAll(".menu-item");

// remove acitve class
const removeActiveClass = () => {
  menuItems.forEach((item) => {
    item.classList.remove("active");
  });
};

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    removeActiveClass();

    item.classList.add("active");

    // if (item.id == notifications.id)
    if (window.innerWidth >= 720) {
      if (item.id != "notifications") {
        document.querySelector(".notifications").style.display = "none";
      } else {
        document.querySelector(".notifications").style.display = "block";
      }

      if (item.id == "messagesMenu") {
        messageBox.style.boxShadow = "inset 0 0 1.2rem var(--btn-color)";
      } else {
        messageBox.style.boxShadow = "";
      }
    }
    if (item.id == "themesMenu") {
      themeContainer.style.display = "grid";
    } else {
      themeContainer.style.display = "none";
    }
  });
});

messageSearchBar.addEventListener("keyup", (val) => {
  const searchValue = val.target.value.toLowerCase();
  message.forEach((message) => {
    const userName = message.querySelector("h4").textContent.toLowerCase();
    const match = searchValue
      .split("")
      .every((word) => userName.includes(word));
    if (match) {
      message.style.display = "flex";
    } else {
      message.style.display = "none";
    }

    message.style.display = match ? "flex" : "none";
  });
});

themesMenu.addEventListener("click", () => {
  themeContainer.style.display = "grid";
});

themeBottom.addEventListener("click", (e) => {
  themeContainer.style.display = "grid";
});

// Close theme container
themeContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("customize-theme")) {
    themeContainer.style.display = "none";
  }
});

const removeCategoryActive = () => {
  category.forEach((cat) => {
    cat.classList.remove("active");
  });
};
category.forEach((cat) => {
  cat.addEventListener("click", () => {
    removeCategoryActive();
    cat.classList.add("active");
  });
});

const removeSpanSizeActive = () => {
  sizeSpan.forEach((span) => {
    span.classList.remove("active");
  });
};
sizeSpan.forEach((span) => {
  span.addEventListener("click", (e) => {
    removeSpanSizeActive();
    span.classList.add("active");

    let fontSize;
    if (span.classList.contains("font-size-1")) {
      fontSize = "11px";
      root.style.setProperty("--sticky-top-left", "7rem");
      root.style.setProperty("--sticky-top-right", "-15rem");
    } else if (span.classList.contains("font-size-2")) {
      fontSize = "12px";
      root.style.setProperty("--sticky-top-left", "7rem");
      root.style.setProperty("--sticky-top-right", "-12.5rem");
    } else if (span.classList.contains("font-size-3")) {
      fontSize = "14px";
      root.style.setProperty("--sticky-top-left", "7rem");
      root.style.setProperty("--sticky-top-right", "-22.5rem");
    } else if (span.classList.contains("font-size-4")) {
      fontSize = "16px";
      root.style.setProperty("--sticky-top-left", "0rem");
      root.style.setProperty("--sticky-top-right", "-30.5rem");
    } else if (span.classList.contains("font-size-5")) {
      fontSize = "17px";
      root.style.setProperty("--sticky-top-left", "-4rem");
      root.style.setProperty("--sticky-top-right", "-34.5rem");
    }

    document.querySelector("html").style.fontSize = fontSize;
  });
});

const removeSpanColorActive = () => {
  colorSpan.forEach((span) => {
    span.classList.remove("active");
  });
};

colorSpan.forEach((span) => {
  span.addEventListener("click", () => {
    removeSpanColorActive();
    span.classList.add("active");
  });

  if (span.classList.contains("color-1")) {
    span.addEventListener("click", () => {
      root.style.setProperty("--btn-color", "hsl(252, 75%, 60%)");
    });
  } else if (span.classList.contains("color-2")) {
    span.addEventListener("click", () => {
      root.style.setProperty("--btn-color", "hsl(52, 75%, 60%)");
    });
  } else if (span.classList.contains("color-3")) {
    span.addEventListener("click", () => {
      root.style.setProperty("--btn-color", "hsl(0, 75%, 60%)");
    });
  } else if (span.classList.contains("color-4")) {
    span.addEventListener("click", () => {
      root.style.setProperty("--btn-color", "hsl(152, 75%, 60%)");
    });
  } else if (span.classList.contains("color-5")) {
    span.addEventListener("click", () => {
      root.style.setProperty("--btn-color", "hsl(202, 75%, 60%)");
    });
  }
});

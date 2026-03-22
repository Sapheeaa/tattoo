function loadHTML(id, file) {
  fetch(file)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Ошибка загрузки " + file);
      }
      return response.text();
    })
    .then((data) => {
      document.getElementById(id).innerHTML = data;
    })
    .catch((error) => console.error(error));
}

document.addEventListener("DOMContentLoaded", () => {
  loadHTML("header", "header.html");
  loadHTML("footer", "footer.html");
});

function nextStep(step) {
  const steps = document.querySelectorAll(".step");

  steps.forEach(function (el) {
    el.classList.remove("active");
  });

  document.getElementById("step" + step).classList.add("active");

  history.pushState({ step: step }, "", "#step" + step);
}

/* обработка кнопки назад браузера */
window.addEventListener("popstate", function (event) {
  if (event.state) {
    const steps = document.querySelectorAll(".step");

    steps.forEach(function (el) {
      el.classList.remove("active");
    });

    document.getElementById("step" + event.state.step).classList.add("active");
  } else {
    /* если вернулись к самому первому состоянию */
    const steps = document.querySelectorAll(".step");

    steps.forEach(function (el) {
      el.classList.remove("active");
    });

    document.getElementById("step1").classList.add("active");
  }
});

/* добавляем первый шаг в историю */
window.addEventListener("load", function () {
  history.replaceState({ step: 1 }, "", "#step1");
});
const fileInput = document.getElementById("photoUpload");
const fileCount = document.getElementById("fileCount");

fileInput.addEventListener("change", function () {
  const count = fileInput.files.length;

  if (count === 0) {
    fileCount.textContent = "";
  } else if (count === 1) {
    fileCount.textContent = "1 файл выбран";
  } else {
    fileCount.textContent = count + " файла выбрано";
  }
});

const ageOptions = document.querySelectorAll('input[name="age"]');
const warning = document.getElementById("warningMessage");

ageOptions.forEach((option) => {
  option.addEventListener("change", function () {
    if (this.value === "no") {
      warning.style.display = "block";
    } else {
      warning.style.display = "none";
    }
  });
});
function goHome() {
  window.location.replace("index.html");
}



function applyTheme(theme) {
  const body = document.body;
  const toggle = document.getElementById("themeToggle");
  const isDark = theme === "dark";

  body.classList.toggle("dark-mode", isDark);
  if (toggle) toggle.checked = isDark;
}




const movies = [
  {
    id: 1,
    title: "The Dark Knight",
    year: 2008,
    genres: ["Hành động", "Tội phạm"],
    director: "Christopher Nolan",
    cast: "Christian Bale, Heath Ledger",
    description:
      "Batman đối đầu với Joker, tên tội phạm nguy hiểm nhất ở Gotham, trong cuộc chiến giữa hỗn loạn và công lý.",

    poster: "images/movie-1.webp",
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
    description:
      "Dom Cobb là kẻ đánh cắp ý thức chuyên nghiệp, xâm nhập vào giấc mơ của người khác để đánh cắp bí mật sâu kín nhất.",
    poster: "images/movie-2.webp",
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genres: ["Khoa học viễn tưởng", "Tâm lý"],
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway",
    description:
      "Trong bối cảnh Trái Đất dần diệt vong, một nhóm phi hành gia vượt qua hố đen để tìm hành tinh mới cho loài người.",
    poster: "images/movie-3.webp",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    year: 2019,
    genres: ["Hành động", "Phiêu lưu"],
    director: "Anthony & Joe Russo",
    cast: "Robert Downey Jr., Chris Evans",
    description:
      "Các Avengers còn sống sót cùng nhau thực hiện nhiệm vụ cuối cùng nhằm đảo ngược thảm kịch do Thanos gây ra.",
    poster: "images/movie-4.webp",
  },
  {
    id: 5,
    title: "Spirited Away",
    year: 2001,
    genres: ["Hoạt hình", "Giả tưởng"],
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi, Miyu Irino",
    description:
      "Cô bé Chihiro lạc vào thế giới linh hồn kỳ ảo và phải làm việc trong nhà tắm của phù thủy Yubaba để giải cứu cha mẹ.",
    poster: "images/movie-5.webp",
  },
  {
    id: 6,
    title: "Seven",
    year: 1995,
    genres: ["Tâm lý", "Tội phạm"],
    director: "David Fincher",
    cast: " Brad Pitt, Morgan Freeman",
    description:
      "Một bộ phim về hai thám tử giết người '(Morgan Freeman và Brad Pitt) Hunt dành cho một kẻ giết người hàng loạt, người biện minh cho tội ác của mình như là sự vắng mặt cho sự thiếu hiểu biết của thế giới của bảy tội lỗi chết người.",
    poster: "images/movie-6.webp",
  },
  {
    id: 7,
    title: "Spider-Man: No Way Home (2021)",
    year: 2021,
    genres: ["Hành động"],
    director: "Jon Watts",
    cast: " Alfred Molina, Andrew Garfield, Angourie Rice, Arian Moayed, Benedict Cumberbatch, Benedict Wong, Hannibal Buress, Jacob Batalon, Jamie Foxx, Jon Favreau",
    description:
      "Peter Parker đã bị lộ mặt và không còn có thể tách biệt cuộc sống bình thường của mình với những yêu cầu cao của việc trở thành một Siêu anh hùng. Khi anh ta yêu cầu sự giúp đỡ từ Doctor Strange, mọi thứ càng trở nên nguy hiểm hơn, buộc anh ta phải khám phá ra ý nghĩa thực sự của việc trở thành Người Nhện.",
    poster: "images/movie-7.webp",
  },
  {
    id: 8,
    title: "Quá Nhanh Quá Nguy Hiểm 10",
    year: 2023,
    genres: ["Hành động"],
    director: "Louis Leterrier",
    cast: " Alan Ritchson, Brie Larson, Charlize Theron, Daniela Melchior, Helen Mirren, Jason Momoa, Jason Statham, Joaqu, John Cena, Jordana Brewster",
    description:
      "Dom Toretto và gia đình anh ta là mục tiêu của đứa con trai đầy thù hận của trùm ma túy Hernan Reyes.",
    poster: "images/movie-9.webp",
  },
  {
    id: 9,
    title: "Nhà Gia Tiên",
    year: 2025,
    genres: ["Tâm lý"],
    director: "Huỳnh Lập",
    cast: " Chí Tâm, Đào Anh Tuấn, Huỳnh Lập, Kiều Linh, Lê Nam, Mai Thế Hiệp, Nguyễn Anh Tú, NS Mạnh Dung, NS Thanh Hiền, NSƯT Hạnh Thuý,",
    description:
      "Một bộ phim về hai thám tử giết người '(Morgan Freeman và Brad Pitt) Hunt dành cho một kẻ giết người hàng loạt, người biện minh cho tội ác của mình như là sự vắng mặt cho sự thiếu hiểu biết của thế giới của bảy tội lỗi chết người.",
    poster: "images/movie-10.webp",
  },
  {
    id: 10,
    title: "Thế giới khủng long: Vương quốc sụp đổ",
    year: 2018 ,
    genres: ["Giả tưởng"],
    director: "J. A. Bayona",
    cast: " Toby Jones,  Chris Pratt,  Ted Levine,  BD WONG,  Rafe Spall,  Bryce Dallas Howard",
    description:
      "Thế Giới Khủng Long: Vương Quốc Sụp Đổ - Jurassic World: Fallen Kingdom là phần tiếp theo trong loạt phim Jurassic Park. Lấy bối cảnh vài năm sau khi công viên khủng long trên đảo Isla Nublar bị phá hủy, bộ phim theo chân Owen Grady và Claire Dearing trong nhiệm vụ giải cứu các loài khủng long khỏi một ngọn núi lửa đang phun trào trên đảo. Tuy nhiên, họ nhanh chóng phát hiện ra âm mưu của một nhóm người muốn lợi dụng khủng long cho mục đích thương mại và quân sự. Bộ phim kết hợp giữa hành động căng thẳng và những khoảnh khắc kinh dị, khi loài khủng long một lần nữa đe dọa đến sự tồn tại của loài người",
    poster: "images/movie-11.webp",
  },
  {
    id: 11,
    title: "Truy Tìm Long Diên Hương",
    year: 2018 ,
    genres: ["Hành động"],
    director: "Dương Minh Chiến",
    cast: " Hoàng Tóc Dài, Ma Ran Đô, Nguyên Thảo, NSND Thanh Nam và một số diễn viên khác, Quang Tuấn",
    description:
      "Truy Tìm Long Diên Hương là phim chiếu rạp Việt Nam lấy bối cảnh tại một ngôi làng chài yên bình ven biển – nơi mà cuộc sống vốn thanh bình bỗng bị đảo lộn khi Long Diên Hương, báu vật linh thiêng và biểu tượng tín ngưỡng bao đời, bất ngờ bị đánh cắp trong một đêm u ám.",
    poster: "images/movie-12.webp",
  },
  {
    id: 10,
    title: "Chuyến Tàu Sinh Tử",
    year: 2018 ,
    genres: ["Giả tưởng", "Kinh dị", "Hành động"],
    director: "Yeon Sang-ho",
    cast: " Gong Yoo, Jung Yu-mi và Ma Dong-seok",
    description:
      "Cuộc chiến sinh tồn giữa hàng nghìn xác sống đẫm máu trên chuyến tàu đến Busan Phim Chuyến Tàu Sinh Tử, hay còn được biết đến với tên gọi tiếng Anh là Train To Busan (Busanhaeng), là một tác phẩm điện ảnh ăn khách được sản xuất năm 2016 tại Hàn Quốc. Với nội dung hấp dẫn, kịch tính và ấn tượng, bộ phim đã nhận được nhiều lời khen ngợi từ khán giả và giới phê bình trên toàn thế giới.",
    poster: "images/movie-13.webp",
  },
];

// Trạng thái bộ lọc hiện tại
let selectedGenres = new Set();
let searchTerm = "";

// DOM elements
const movieListEl = document.getElementById("movieList");
const genresListEl = document.getElementById("genresList");
const searchInputEl = document.getElementById("searchInput");
const movieModalEl = document.getElementById("movieModal");
const modalPosterEl = document.getElementById("modalPoster");
const modalTitleEl = document.getElementById("modalTitle");
const modalYearEl = document.getElementById("modalYear");
const modalDirectorEl = document.getElementById("modalDirector");
const modalCastEl = document.getElementById("modalCast");
const modalDescriptionEl = document.getElementById("modalDescription");

// Tạo 1 movie card từ template
function createMovieCard(movie) {
  const template = document.getElementById("movie-card-template");
  if (!template || !movieListEl) return null;

  const node = template.content.firstElementChild.cloneNode(true);
  const posterEl = node.querySelector(".movie-card__poster");
  const titleEl = node.querySelector(".movie-card__title");
  const yearEl = node.querySelector(".movie-card__year");

  if (posterEl) {
    posterEl.src = movie.poster;
    posterEl.alt = movie.title;
  }
  if (titleEl) titleEl.textContent = movie.title;
  if (yearEl) yearEl.textContent = movie.year;

  // mở modal khi click vào card
  node.addEventListener("click", () => {
    openMovieModal(movie);
  });

  node.addEventListener("keypress", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMovieModal(movie);
    }
  });

  return node;
}

// 1. Hiển thị dữ liệu phim
function renderMovies(list) {
  if (!movieListEl) return;
  movieListEl.innerHTML = "";

  if (!list.length) {
    movieListEl.textContent = "Không tìm thấy phim phù hợp.";
    return;
  }

  const fragment = document.createDocumentFragment();
  list.forEach((movie) => {
    const card = createMovieCard(movie);
    if (card) fragment.appendChild(card);
  });

  movieListEl.appendChild(fragment);
}

// 2. Tạo checkbox thể loại tự động từ mảng dữ liệu
function getUniqueGenres() {
  const result = new Set();
  movies.forEach((movie) => {
    movie.genres.forEach((g) => result.add(g));
  });
  return Array.from(result).sort((a, b) => a.localeCompare(b, "vi"));
}

function renderGenreFilters() {
  if (!genresListEl) return;
  genresListEl.innerHTML = "";

  const genres = getUniqueGenres();

  genres.forEach((genre) => {
    const label = document.createElement("label");
    label.className = "checkbox-item";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = genre;

    input.addEventListener("change", () => {
      if (input.checked) {
        selectedGenres.add(genre);
      } else {
        selectedGenres.delete(genre);
      }
      applyFilters();
    });

    const span = document.createElement("span");
    span.textContent = genre;

    label.appendChild(input);
    label.appendChild(span);
    genresListEl.appendChild(label);
  });
}

// 3 + 4. Lọc kết hợp theo thể loại + từ khóa
function applyFilters() {
  const term = searchTerm.trim().toLowerCase();

  const filtered = movies.filter((movie) => {
    // Lọc theo thể loại (nếu có chọn)
    if (selectedGenres.size > 0) {
      const hasGenre = movie.genres.some((g) => selectedGenres.has(g));
      if (!hasGenre) return false;
    }

    // Lọc theo từ khóa trong tên phim
    if (term) {
      return movie.title.toLowerCase().includes(term);
    }

    return true;
  });

  renderMovies(filtered);
}

// Modal chi tiết phim
function openMovieModal(movie) {
  if (!movieModalEl) return;

  if (modalPosterEl) {
    modalPosterEl.src = movie.poster;
    modalPosterEl.alt = movie.title;
  }
  if (modalTitleEl) modalTitleEl.textContent = movie.title;
  if (modalYearEl) modalYearEl.textContent = "Năm phát hành: " + movie.year;
  if (modalDirectorEl) modalDirectorEl.textContent = "Đạo diễn: " + (movie.director || "Đang cập nhật");
  if (modalCastEl) modalCastEl.textContent = "Diễn viên: " + (movie.cast || "Đang cập nhật");
  if (modalDescriptionEl)
    modalDescriptionEl.textContent = movie.description || "Chưa có mô tả cho bộ phim này.";

  movieModalEl.classList.add("modal--open");
  movieModalEl.setAttribute("aria-hidden", "false");
}

function closeMovieModal() {
  if (!movieModalEl) return;
  movieModalEl.classList.remove("modal--open");
  movieModalEl.setAttribute("aria-hidden", "true");
}

// 5. Debounce cho ô tìm kiếm
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}

const handleSearchChange = debounce((value) => {
  searchTerm = value;
  applyFilters();
}, 400); // 300-500ms

document.addEventListener("DOMContentLoaded", () => {
  // Khởi tạo theme (Bài 1)
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    const savedTheme = localStorage.getItem("theme"); // "light" | "dark"
    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    } else {
      const prefersDark =
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }

    toggle.addEventListener("change", () => {
      const theme = toggle.checked ? "dark" : "light";
      localStorage.setItem("theme", theme);
      applyTheme(theme);
    });
  }

  // Khởi tạo dữ liệu và bộ lọc (Bài 2)
  renderGenreFilters();
  renderMovies(movies);

  if (searchInputEl) {
    searchInputEl.addEventListener("input", (e) => {
      handleSearchChange(e.target.value);
    });
  }

  // Sự kiện đóng modal
  if (movieModalEl) {
    movieModalEl.addEventListener("click", (e) => {
      const target = e.target;
      if (target.hasAttribute("data-modal-close")) {
        closeMovieModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMovieModal();
      }
    });
  }
});


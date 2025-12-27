const vocabularyData = [
  {
    id: 1,
    word: "kneel down",
    ipa: "/niːl daʊn/",
    meaning: "khuỵu xuống",
    example: "He had to kneel down to pick up the coin.",
  },
  {
    id: 2,
    word: "ceiling",
    ipa: "/ˈsiː.lɪŋ/",
    meaning: "trần nhà",
    example: "The room has a very high ceiling.",
  },
  {
    id: 3,
    word: "whole",
    ipa: "/həʊl/",
    meaning: "toàn bộ",
    example: "I ate the whole cake.",
  },
  {
    id: 4,
    word: "mural",
    ipa: "/ˈmjʊə.rəl/",
    meaning: "tranh tường",
    example: "They painted a mural on the school wall.",
  },
  {
    id: 5,
    word: "have an opening",
    ipa: "/hæv ən ˈəʊ.pən.ɪŋ/",
    meaning: "có một vị trí tuyển dụng",
    example: "We have an opening in the sales department.",
  },
  {
    id: 6,
    word: "recital",
    ipa: "/rɪˈsaɪ.təl/",
    meaning: "buổi biểu diễn độc tấu",
    example: "She invited me to her piano recital.",
  },
  {
    id: 7,
    word: "receptionist",
    ipa: "/rɪˈsep.ʃən.ɪst/",
    meaning: "lễ tân",
    example: "The receptionist greeted us warmly.",
  },
  {
    id: 8,
    word: "awfully",
    ipa: "/ˈɔː.fəl.i/",
    meaning: "cực kỳ, rất",
    example: "I am awfully sorry for the mistake.",
  },
  {
    id: 9,
    word: "high-rise",
    ipa: "/ˈhaɪ.raɪz/",
    meaning: "cao tầng",
    example: "He lives in a high-rise apartment.",
  },
  {
    id: 10,
    word: "sales report",
    ipa: "/seɪlz rɪˈpɔːt/",
    meaning: "báo cáo bán hàng",
    example: "Submit the sales report by Friday.",
  },
  {
    id: 11,
    word: "shipment",
    ipa: "/ˈʃɪp.mənt/",
    meaning: "sự vận chuyển hàng, lô hàng",
    example: "The shipment arrived two days late.",
  },
  {
    id: 12,
    word: "assembly",
    ipa: "/əˈsem.bli/",
    meaning: "quy trình lắp ráp",
    example: "The car is ready for assembly.",
  },
  {
    id: 13,
    word: "layout",
    ipa: "/ˈleɪ.aʊt/",
    meaning: "bố cục",
    example: "I like the layout of this website.",
  },
  {
    id: 14,
    word: "revenue",
    ipa: "/ˈrev.ən.juː/",
    meaning: "doanh thu",
    example: "The company's revenue increased this year.",
  },
  {
    id: 15,
    word: "informative",
    ipa: "/ɪnˈfɔː.mə.tɪv/",
    meaning: "bổ ích, nhiều thông tin",
    example: "The lecture was very informative.",
  },
  {
    id: 16,
    word: "cost estimate",
    ipa: "/kɒst ˈes.tɪ.meɪt/",
    meaning: "ước tính chi phí",
    example: "Can you give me a cost estimate for the repair?",
  },
  {
    id: 17,
    word: "manufacture",
    ipa: "/ˌmæn.jəˈfæk.tʃər/",
    meaning: "sản xuất, chế tạo",
    example: "They manufacture electronic components.",
  },
  {
    id: 18,
    word: "be in charge of",
    ipa: "/biː ɪn tʃɑːdʒ əv/",
    meaning: "chịu trách nhiệm cho",
    example: "Who is in charge of this project?",
  },
  {
    id: 19,
    word: "shut off",
    ipa: "/ʃʌt ɔːf/",
    meaning: "ngừng hoạt động, tắt đi",
    example: "Please shut off the engine.",
  },
  {
    id: 20,
    word: "participate",
    ipa: "/pɑːˈtɪs.ɪ.peɪt/",
    meaning: "tham gia",
    example: "Students are encouraged to participate in sports.",
  },
  {
    id: 21,
    word: "expiration day",
    ipa: "/ˌek.spəˈreɪ.ʃən deɪ/",
    meaning: "ngày hết hạn",
    example: "Check the expiration day on the package.",
  },
  {
    id: 22,
    word: "retirement",
    ipa: "/rɪˈtaɪə.mənt/",
    meaning: "sự nghỉ hưu",
    example: "He is saving for his retirement.",
  },
  {
    id: 23,
    word: "authorize",
    ipa: "/ˈɔː.θər.aɪz/",
    meaning: "cấp quyền, cho phép",
    example: "I cannot authorize this payment.",
  },
  {
    id: 24,
    word: "identify",
    ipa: "/aɪˈden.tɪ.faɪ/",
    meaning: "nhận diện",
    example: "Can you identify the thief?",
  },
  {
    id: 25,
    word: "generate",
    ipa: "/ˈdʒen.ə.reɪt/",
    meaning: "tạo ra, sản xuất (năng lượng/ý tưởng)",
    example: "We need to generate new ideas.",
  },
  {
    id: 26,
    word: "efficiency",
    ipa: "/ɪˈfɪʃ.ən.si/",
    meaning: "sự hiệu quả",
    example: "We need to improve the efficiency of the engine.",
  },
  {
    id: 27,
    word: "testimonial",
    ipa: "/ˌtes.tɪˈməʊ.ni.əl/",
    meaning: "lời chứng thực, nhận xét của khách",
    example: "The website is full of positive testimonials.",
  },
  {
    id: 28,
    word: "resurface",
    ipa: "/ˌriːˈsɜː.fɪs/",
    meaning: "lát lại mặt đường / nổi lên lại",
    example: "They will resurface the road next week.",
  },
  {
    id: 29,
    word: "representative",
    ipa: "/ˌrep.rɪˈzen.tə.tɪv/",
    meaning: "người đại diện",
    example: "Speak to our customer service representative.",
  },
  {
    id: 30,
    word: "approval",
    ipa: "/əˈpruː.vəl/",
    meaning: "sự phê duyệt",
    example: "We are waiting for final approval.",
  },
  {
    id: 31,
    word: "knowledgeable",
    ipa: "/ˈnɒl.ɪ.dʒə.bəl/",
    meaning: "có kiến thức, am hiểu",
    example: "She is very knowledgeable about history.",
  },
  {
    id: 32,
    word: "compliment",
    ipa: "/ˈkɒm.plɪ.mənt/",
    meaning: "lời khen",
    example: "He paid her a nice compliment.",
  },
  {
    id: 33,
    word: "obtain",
    ipa: "/əbˈteɪn/",
    meaning: "có được",
    example: "How did you obtain this information?",
  },
  {
    id: 34,
    word: "financing",
    ipa: "/fəˈnæn.sɪŋ/",
    meaning: "việc tài trợ vốn, tài chính",
    example: "We secured financing for the new building.",
  },
  {
    id: 35,
    word: "coordinator",
    ipa: "/kəʊˈɔː.dɪ.neɪ.tər/",
    meaning: "người điều phối",
    example: "The event coordinator is very busy.",
  },
  {
    id: 36,
    word: "attract",
    ipa: "/əˈtrækt/",
    meaning: "thu hút",
    example: "The flowers attract bees.",
  },
  {
    id: 37,
    word: "draft",
    ipa: "/drɑːft/",
    meaning: "bản nháp",
    example: "This is just a rough draft.",
  },
  {
    id: 38,
    word: "standard",
    ipa: "/ˈstæn.dəd/",
    meaning: "tiêu chuẩn",
    example: "Their work meets high standards.",
  },
  {
    id: 39,
    word: "identification",
    ipa: "/aɪˌden.tɪ.fɪˈkeɪ.ʃən/",
    meaning: "giấy tờ tuỳ thân (ID)",
    example: "Please show your identification.",
  },
  {
    id: 40,
    word: "come along",
    ipa: "/kʌm əˈlɒŋ/",
    meaning: "tiến bộ, xuất hiện",
    example: "How is the project coming along?",
  },
  {
    id: 41,
    word: "by means of",
    ipa: "/baɪ miːnz əv/",
    meaning: "bằng phương tiện/cách thức gì",
    example: "We climbed up by means of a rope.",
  },
  {
    id: 42,
    word: "specialized",
    ipa: "/ˈspeʃ.əl.aɪzd/",
    meaning: "có chuyên môn, chuyên dụng",
    example: "This job requires specialized skills.",
  },
  {
    id: 43,
    word: "feature",
    ipa: "/ˈfiː.tʃər/",
    meaning: "đặc điểm",
    example: "Safety is a key feature of this car.",
  },
  {
    id: 44,
    word: "job description",
    ipa: "/ˈdʒɒb dɪˌskrɪp.ʃən/",
    meaning: "mô tả công việc",
    example: "Read the job description carefully.",
  },
  {
    id: 45,
    word: "valid",
    ipa: "/ˈvæl.ɪd/",
    meaning: "còn hiệu lực, hợp lệ",
    example: "Your passport must be valid for six months.",
  },
  {
    id: 46,
    word: "crowded",
    ipa: "/ˈkraʊ.dɪd/",
    meaning: "đông đúc",
    example: "The bus was very crowded.",
  },
  {
    id: 47,
    word: "challenging",
    ipa: "/ˈtʃæl.ɪn.dʒɪŋ/",
    meaning: "đầy thử thách",
    example: "The exam was quite challenging.",
  },
  {
    id: 48,
    word: "confirm",
    ipa: "/kənˈfɜːm/",
    meaning: "xác nhận",
    example: "Please confirm your attendance.",
  },
  {
    id: 49,
    word: "set aside",
    ipa: "/set əˈsaɪd/",
    meaning: "để dành (tiền/thời gian)",
    example: "Try to set aside some money each month.",
  },
  {
    id: 50,
    word: "increase",
    ipa: "/ɪnˈkriːs/",
    meaning: "tăng",
    example: "Sales increased by 10%.",
  },
  {
    id: 51,
    word: "available",
    ipa: "/əˈveɪ.lə.bəl/",
    meaning: "có sẵn",
    example: "Tickets are still available.",
  },
  {
    id: 52,
    word: "expedite",
    ipa: "/ˈek.spə.daɪt/",
    meaning: "đẩy nhanh, xúc tiến",
    example: "We will try to expedite your order.",
  },
  {
    id: 53,
    word: "consultation",
    ipa: "/ˌkɒn.sʌlˈteɪ.ʃən/",
    meaning: "sự tư vấn",
    example: "The initial consultation is free.",
  },
  {
    id: 54,
    word: "estate",
    ipa: "/ɪˈsteɪt/",
    meaning: "bất động sản, điền trang",
    example: "He works as a real estate agent.",
  },
  {
    id: 55,
    word: "landscape",
    ipa: "/ˈlænd.skeɪp/",
    meaning: "tạo cảnh quan",
    example: "They plan to landscape the garden.",
  },
  {
    id: 56,
    word: "volunteer",
    ipa: "/ˌvɒl.ənˈtɪər/",
    meaning: "tình nguyện viên",
    example: "She works as a volunteer at the hospital.",
  },
  {
    id: 57,
    word: "eligible",
    ipa: "/ˈel.ɪ.dʒə.bəl/",
    meaning: "đủ điều kiện",
    example: "You are eligible for a discount.",
  },
  {
    id: 58,
    word: "complimentary",
    ipa: "/ˌkɒm.plɪˈmen.tər.i/",
    meaning: "miễn phí / ca ngợi",
    example: "Guests receive a complimentary breakfast.",
  },
  {
    id: 59,
    word: "house",
    ipa: "/haʊs/",
    meaning: "chứa, cho ở (trong tòa nhà)",
    example: "The museum is housed in an old castle.",
  },
  {
    id: 60,
    word: "botanical garden",
    ipa: "/bəˌtæn.ɪk ˈɡɑː.dən/",
    meaning: "vườn bách thảo",
    example: "We visited the botanical garden on Sunday.",
  },
  {
    id: 61,
    word: "administrative",
    ipa: "/ədˈmɪn.ɪ.strə.tɪv/",
    meaning: "thuộc quản trị/hành chính",
    example: "She has many administrative duties.",
  },
  {
    id: 62,
    word: "deadline",
    ipa: "/ˈded.laɪn/",
    meaning: "thời hạn",
    example: "The deadline for the project is tomorrow.",
  },
  {
    id: 63,
    word: "alternative",
    ipa: "/ɒlˈtɜː.nə.tɪv/",
    meaning: "sự thay thế",
    example: "We need to find an alternative route.",
  },
  {
    id: 64,
    word: "retrieve",
    ipa: "/rɪˈtriːv/",
    meaning: "lấy lại, tìm lại được",
    example: "I managed to retrieve the deleted file.",
  },
  {
    id: 65,
    word: "end up in",
    ipa: "/end ʌp ɪn/",
    meaning: "kết cục ở đâu",
    example: "If you're not careful, you'll end up in trouble.",
  },
  {
    id: 66,
    word: "leftover",
    ipa: "/ˈleftˌəʊ.vər/",
    meaning: "phần thừa",
    example: "We ate leftover pizza for lunch.",
  },
  {
    id: 67,
    word: "instruction",
    ipa: "/ɪnˈstrʌk.ʃən/",
    meaning: "sự hướng dẫn",
    example: "Follow the instructions carefully.",
  },
  {
    id: 68,
    word: "organize",
    ipa: "/ˈɔː.ɡən.aɪz/",
    meaning: "tổ chức",
    example: "She helped organize the conference.",
  },
  {
    id: 69,
    word: "gather",
    ipa: "/ˈɡæð.ər/",
    meaning: "tụ họp, thu thập",
    example: "Crowds gathered to see the parade.",
  },
  {
    id: 70,
    word: "press conference",
    ipa: "/ˈpres ˌkɒn.fər.əns/",
    meaning: "họp báo",
    example: "The CEO held a press conference.",
  },
  {
    id: 71,
    word: "underway",
    ipa: "/ˌʌn.dəˈweɪ/",
    meaning: "đang diễn ra, đang thực hiện",
    example: "Construction is currently underway.",
  },
  {
    id: 72,
    word: "prototype",
    ipa: "/ˈprəʊ.tə.taɪp/",
    meaning: "nguyên mẫu",
    example: "They built a prototype of the device.",
  },
  {
    id: 73,
    word: "deny",
    ipa: "/dɪˈnaɪ/",
    meaning: "phủ nhận, từ chối",
    example: "He denied breaking the window.",
  },
  {
    id: 74,
    word: "responsibility",
    ipa: "/rɪˌspɒn.sɪˈbɪl.ə.ti/",
    meaning: "trách nhiệm",
    example: "It is your responsibility to lock the door.",
  },
  {
    id: 75,
    word: "settle into",
    ipa: "/ˈset.l̩ ɪn.tuː/",
    meaning: "hòa nhập, quen với (môi trường mới)",
    example: "It took time to settle into my new job.",
  },
  {
    id: 76,
    word: "point out",
    ipa: "/pɔɪnt aʊt/",
    meaning: "chỉ ra",
    example: "He pointed out the mistake in my report.",
  },
  {
    id: 77,
    word: "take advantage of",
    ipa: "/teɪk ədˈvɑːn.tɪdʒ əv/",
    meaning: "tận dụng",
    example: "Take advantage of the nice weather.",
  },
  {
    id: 78,
    word: "price quote",
    ipa: "/praɪs kwəʊt/",
    meaning: "báo giá",
    example: "Get a price quote from the contractor.",
  },
  {
    id: 79,
    word: "custodial staff",
    ipa: "/kʌsˈtəʊ.di.əl stɑːf/",
    meaning: "nhân viên dọn dẹp/trông coi",
    example: "The custodial staff cleans the building nightly.",
  },
  {
    id: 80,
    word: "polish",
    ipa: "/ˈpɒl.ɪʃ/",
    meaning: "đánh bóng",
    example: "He spent hours polishing his car.",
  },
];
// --- QUẢN LÝ TRẠNG THÁI (STATE) ---
let currentVocabList = [...vocabularyData];
let learnedIds = JSON.parse(localStorage.getItem("learnedWords")) || [];
let currentIndex = 0; // Index Flashcard

// Biến cho phần Practice Quiz
let quizIndex = 0;
let wrongAnswers = [];
let isReviewMode = false;

// Biến cho phần Context Quiz
let contextIndex = 0;

// --- DOM ELEMENTS ---
// Navigation
const navItems = document.querySelectorAll("nav ul li");
const sections = document.querySelectorAll(".section");

// Flashcard
const flashcard = document.getElementById("flashcard");
const elWord = document.getElementById("vocab-word");
const elIpa = document.getElementById("vocab-ipa");
const elMeaning = document.getElementById("vocab-meaning");
const elExample = document.getElementById("vocab-example");
const elCounter = document.getElementById("card-counter");
const btnSpeak = document.getElementById("btn-speak");
const btnNext = document.getElementById("btn-next");
const btnPrev = document.getElementById("btn-prev");
const btnShuffle = document.getElementById("btn-shuffle");
const btnMarkLearned = document.getElementById("btn-mark-learned");
const inputJump = document.getElementById("jump-input");
const btnJump = document.getElementById("btn-jump");

// Practice Quiz
const quizWordEl = document.getElementById("quiz-word");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const btnNextQuiz = document.getElementById("btn-next-quiz");
const wrongCountEl = document.getElementById("wrong-count");
const btnReviewMistakes = document.getElementById("btn-review-mistakes");
const quizModeLabel = document.getElementById("quiz-mode-label");

// Context Quiz (ĐIỀN TỪ) - CẬP NHẬT BIẾN
const contextSentenceEl = document.getElementById("context-sentence");
const contextOptionsEl = document.getElementById("context-options");
const contextFeedbackEl = document.getElementById("context-feedback");
const contextCounterEl = document.getElementById("context-counter");
const btnNextContextAuto = document.getElementById("btn-next-context-auto");
const btnRestartContext = document.getElementById("btn-restart-context");
// Các nút mới thêm
const btnContextPrev = document.getElementById("btn-context-prev");
const btnContextNext = document.getElementById("btn-context-next");

// Progress
const progressPercentEl = document.getElementById("progress-percent");
const learnedCountEl = document.getElementById("learned-count");
const totalCountEl = document.getElementById("total-count");
const btnViewLearned = document.getElementById("btn-view-learned");
const learnedListBox = document.getElementById("learned-list-container");
const learnedListContent = document.getElementById("learned-list-content");
const btnCloseList = document.getElementById("btn-close-list");
const btnReset = document.getElementById("btn-reset");
const circularProgress = document.querySelector(".circular-progress");

// --- KHỞI TẠO ---
window.addEventListener("DOMContentLoaded", () => {
  loadFlashcard(currentIndex);
  updateProgressUI();

  // Khởi tạo các bài tập
  loadPracticeQuiz();
  loadContextQuiz();
});

// --- CHỨC NĂNG 1: NAVIGATION (CHUYỂN TAB) ---
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");

    const targetId = item.getAttribute("data-target");
    sections.forEach((sec) => sec.classList.remove("active-section"));
    document.getElementById(targetId).classList.add("active-section");

    if (targetId === "home") window.scrollTo(0, 0);
    // Nếu chuyển sang tab writing thì load lại để đảm bảo cập nhật
    if (targetId === "writing") loadContextQuiz();
  });
});

window.navigateTo = (targetId) => {
  document.querySelector(`nav ul li[data-target="${targetId}"]`).click();
};

// --- CHỨC NĂNG 2: FLASHCARD ---
function loadFlashcard(index) {
  const data = currentVocabList[index];
  flashcard.classList.remove("flipped");
  elWord.textContent = data.word;
  elIpa.textContent = data.ipa;
  elMeaning.textContent = data.meaning;
  elExample.textContent = `"${data.example}"`;
  elCounter.textContent = `${index + 1}/${currentVocabList.length}`;

  if (learnedIds.includes(data.id)) {
    btnMarkLearned.textContent = "🎉 Đã thuộc từ này";
    btnMarkLearned.disabled = true;
    btnMarkLearned.classList.replace("btn-success", "btn-secondary");
  } else {
    btnMarkLearned.textContent = "✅ Đã thuộc từ này";
    btnMarkLearned.disabled = false;
    btnMarkLearned.classList.replace("btn-secondary", "btn-success");
  }
}

flashcard.addEventListener("click", () => {
  flashcard.classList.toggle("flipped");
});

btnSpeak.addEventListener("click", (e) => {
  e.stopPropagation();
  const utterance = new SpeechSynthesisUtterance(
    currentVocabList[currentIndex].word
  );
  utterance.lang = "en-US";
  window.speechSynthesis.speak(utterance);
});

btnNext.addEventListener("click", () => {
  if (currentIndex < currentVocabList.length - 1) {
    currentIndex++;
    loadFlashcard(currentIndex);
  } else {
    currentIndex = 0;
    loadFlashcard(currentIndex);
  }
});

btnPrev.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadFlashcard(currentIndex);
  } else {
    currentIndex = currentVocabList.length - 1;
    loadFlashcard(currentIndex);
  }
});

btnJump.addEventListener("click", () => {
  const val = parseInt(inputJump.value);
  if (val >= 1 && val <= currentVocabList.length) {
    currentIndex = val - 1;
    loadFlashcard(currentIndex);
    inputJump.value = "";
  } else {
    alert(`Vui lòng nhập số từ 1 đến ${currentVocabList.length}`);
  }
});

btnShuffle.addEventListener("click", () => {
  for (let i = currentVocabList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentVocabList[i], currentVocabList[j]] = [
      currentVocabList[j],
      currentVocabList[i],
    ];
  }
  currentIndex = 0;
  loadFlashcard(currentIndex);

  const originalText = btnShuffle.innerHTML;
  btnShuffle.innerHTML = "Đã trộn!";
  setTimeout(() => (btnShuffle.innerHTML = originalText), 1000);
});

btnMarkLearned.addEventListener("click", (e) => {
  e.stopPropagation();
  const currentItem = currentVocabList[currentIndex];
  if (!learnedIds.includes(currentItem.id)) {
    learnedIds.push(currentItem.id);
    localStorage.setItem("learnedWords", JSON.stringify(learnedIds));
    updateProgressUI();
    loadFlashcard(currentIndex);
  }
});

// --- CHỨC NĂNG 3: PRACTICE QUIZ ---
function loadPracticeQuiz() {
  quizFeedbackEl.textContent = "";
  quizOptionsEl.innerHTML = "";
  btnNextQuiz.style.display = "none";

  let sourceList = isReviewMode ? wrongAnswers : vocabularyData;
  if (isReviewMode && wrongAnswers.length === 0) {
    isReviewMode = false;
    quizModeLabel.style.display = "none";
    alert("Bạn đã hoàn thành các câu sai!");
    loadPracticeQuiz();
    return;
  }

  if (quizIndex >= sourceList.length) quizIndex = 0;

  const questionData = sourceList[quizIndex];
  quizWordEl.textContent = questionData.word;

  let options = [questionData];
  while (options.length < 4) {
    const randomItem =
      vocabularyData[Math.floor(Math.random() * vocabularyData.length)];
    if (!options.some((o) => o.id === randomItem.id)) options.push(randomItem);
  }
  options.sort(() => Math.random() - 0.5);

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.meaning;
    btn.onclick = () => checkQuizAnswer(opt, questionData, btn);
    quizOptionsEl.appendChild(btn);
  });
}

function checkQuizAnswer(selected, correct, btnElement) {
  const allBtns = quizOptionsEl.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (selected.id === correct.id) {
    btnElement.classList.add("correct");
    quizFeedbackEl.textContent = "Chính xác! 🎉";
    quizFeedbackEl.style.color = "var(--success)";

    if (isReviewMode) {
      wrongAnswers = wrongAnswers.filter((w) => w.id !== correct.id);
      updateWrongCount();
    }
  } else {
    btnElement.classList.add("wrong");
    quizFeedbackEl.textContent = `Sai rồi! Đáp án là: ${correct.meaning}`;
    quizFeedbackEl.style.color = "var(--error)";
    allBtns.forEach((b) => {
      if (b.textContent === correct.meaning) b.classList.add("correct");
    });
    if (!wrongAnswers.some((w) => w.id === correct.id)) {
      wrongAnswers.push(correct);
      updateWrongCount();
    }
  }
  btnNextQuiz.style.display = "inline-block";
}

btnNextQuiz.addEventListener("click", () => {
  if (!isReviewMode) {
    quizIndex = Math.floor(Math.random() * vocabularyData.length);
  } else {
    quizIndex = 0;
  }
  loadPracticeQuiz();
});

function updateWrongCount() {
  wrongCountEl.textContent = wrongAnswers.length;
  btnReviewMistakes.disabled = wrongAnswers.length === 0;
}

btnReviewMistakes.addEventListener("click", () => {
  isReviewMode = true;
  quizModeLabel.style.display = "inline-block";
  quizIndex = 0;
  loadPracticeQuiz();
});

// --- CHỨC NĂNG 4: CONTEXT QUIZ (ĐIỀN TỪ) ---
function loadContextQuiz() {
  // Reset UI
  contextFeedbackEl.textContent = "";
  contextOptionsEl.innerHTML = "";
  btnNextContextAuto.style.display = "none";
  btnRestartContext.style.display = "none";
  contextSentenceEl.style.display = "block";

  // 1. Logic nút điều hướng (CẬP NHẬT)
  // Khóa nút Previous nếu ở câu đầu
  btnContextPrev.disabled = contextIndex === 0;
  // Khóa nút Next nếu ở câu cuối
  btnContextNext.disabled = contextIndex === vocabularyData.length - 1;

  // 2. Kiểm tra hoàn thành (nếu đi quá số lượng)
  if (contextIndex >= vocabularyData.length) {
    contextSentenceEl.innerHTML = "🎉 Bạn đã hoàn thành hết danh sách.";
    contextCounterEl.textContent = `${vocabularyData.length}/${vocabularyData.length}`;
    btnRestartContext.style.display = "inline-block";
    return;
  }

  const data = vocabularyData[contextIndex];
  contextCounterEl.textContent = `${contextIndex + 1}/${vocabularyData.length}`;

  // Regex thay thế từ
  const regex = new RegExp(`\\b${data.word}\\b`, "gi");
  if (!data.example.match(regex)) {
    // Nếu câu lỗi không tìm thấy từ, tự động next
    console.log("Skipping sentence due to mismatch:", data.word);
    if (contextIndex < vocabularyData.length - 1) {
      contextIndex++;
      loadContextQuiz();
    }
    return;
  }

  const hiddenSentence = data.example.replace(
    regex,
    `<span class="blank-highlight">_____</span>`
  );
  contextSentenceEl.innerHTML = hiddenSentence;

  // Tạo đáp án
  let options = [data];
  while (options.length < 4) {
    const randomItem =
      vocabularyData[Math.floor(Math.random() * vocabularyData.length)];
    if (!options.some((o) => o.id === randomItem.id)) options.push(randomItem);
  }
  options.sort(() => Math.random() - 0.5);

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.word;
    btn.onclick = () => checkContextAnswer(opt.id, data.id, data.word, btn);
    contextOptionsEl.appendChild(btn);
  });
}

function checkContextAnswer(selectedId, correctId, correctWord, btnElement) {
  const allBtns = contextOptionsEl.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (selectedId === correctId) {
    btnElement.classList.add("correct");
    contextFeedbackEl.textContent = "Chính xác!";
    contextFeedbackEl.style.color = "var(--success)";

    // Điền từ vào chỗ trống
    const blank = contextSentenceEl.querySelector(".blank-highlight");
    if (blank) {
      blank.textContent = correctWord;
      blank.classList.add("filled");
    }

    // Hiện nút Next (nếu muốn next thủ công)
    if (contextIndex < vocabularyData.length - 1) {
      btnNextContextAuto.style.display = "inline-block";
    }
  } else {
    btnElement.classList.add("wrong");
    contextFeedbackEl.textContent = `Sai rồi! Đáp án là: ${correctWord}`;
    contextFeedbackEl.style.color = "var(--error)";
    allBtns.forEach((b) => {
      if (b.textContent === correctWord) b.classList.add("correct");
    });
  }
}

// Event Listeners cho Context
btnNextContextAuto.addEventListener("click", () => {
  if (contextIndex < vocabularyData.length - 1) {
    contextIndex++;
    loadContextQuiz();
  }
});

btnRestartContext.addEventListener("click", () => {
  contextIndex = 0;
  loadContextQuiz();
});

// --- SỰ KIỆN MỚI CHO NÚT ĐIỀU HƯỚNG CONTEXT ---
btnContextPrev.addEventListener("click", () => {
  if (contextIndex > 0) {
    contextIndex--;
    loadContextQuiz();
  }
});

btnContextNext.addEventListener("click", () => {
  if (contextIndex < vocabularyData.length - 1) {
    contextIndex++;
    loadContextQuiz();
  }
});

// --- CHỨC NĂNG 5: PROGRESS ---
function updateProgressUI() {
  const learnedCount = learnedIds.length;
  const total = vocabularyData.length;
  learnedCountEl.textContent = learnedCount;
  totalCountEl.textContent = total;

  const percent = Math.round((learnedCount / total) * 100);
  progressPercentEl.textContent = `${percent}%`;

  circularProgress.style.background = `conic-gradient(
    var(--success) ${percent * 3.6}deg,
    #cadcff ${percent * 3.6}deg
  )`;
}

btnViewLearned.addEventListener("click", () => {
  learnedListContent.innerHTML = "";
  if (learnedIds.length === 0) {
    learnedListContent.innerHTML =
      "<p style='padding:10px; text-align:center'>Chưa có từ nào.</p>";
  } else {
    learnedIds.forEach((id) => {
      const item = vocabularyData.find((v) => v.id === id);
      if (item) {
        const li = document.createElement("li");
        li.className = "learned-item";
        li.innerHTML = `
          <span class="learned-word">${item.word}</span>
          <span class="learned-meaning">${item.meaning}</span>
        `;
        learnedListContent.appendChild(li);
      }
    });
  }
  learnedListBox.style.display = "block";
});

btnCloseList.addEventListener("click", () => {
  learnedListBox.style.display = "none";
});

btnReset.addEventListener("click", () => {
  if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ?")) {
    learnedIds = [];
    localStorage.removeItem("learnedWords");
    updateProgressUI();
    loadFlashcard(currentIndex);
    alert("Đã reset!");
  }
});

/**
 * Tạo Google Form trắc nghiệm từ mảng questions.
 *
 * Cách dùng:
 * 1. Dán const questions = [...] tại vị trí được đánh dấu bên dưới.
 * 2. Chỉnh CONFIG.
 * 3. Chạy createQuizForm() một lần.
 *
 * Lưu ý: Mỗi lần chạy hàm sẽ tạo một biểu mẫu mới.
 */

const CONFIG = {
  title: "Bài kiểm tra trắc nghiệm",
  description: "Thí sinh chọn một đáp án chính xác nhất.",
  pointsPerQuestion: 1,
  collectEmail: false,
  progressBar: true,
  shuffleQuestions: false,
  allowResponseEdits: false,
  showLinkToRespondAgain: false,
  confirmationMessage: "Cảm ơn bạn đã hoàn thành bài kiểm tra!"
};

// DÁN MẢNG QUESTIONS VÀO ĐÂY
const questions = [
  {
    text: "Câu 1. Ví dụ câu hỏi mẫu: HTML là viết tắt của cụm từ nào?",
    options: [
      "A. HyperText Markup Language",
      "B. HighText Machine Language",
      "C. HyperTool Multi Language",
      "D. HomeText Markup Language"
    ],
    correct: "A"
  }
];

function validateQuestions_(data) {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Danh sách questions phải là một mảng không rỗng.");
  }

  data.forEach((q, index) => {
    const number = index + 1;

    if (!q || typeof q.text !== "string" || !q.text.trim()) {
      throw new Error(`Câu ${number}: thiếu nội dung text.`);
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`Câu ${number}: options phải có đúng 4 phương án.`);
    }

    const expected = ["A", "B", "C", "D"];
    q.options.forEach((option, optionIndex) => {
      if (typeof option !== "string" ||
          option.charAt(0).toUpperCase() !== expected[optionIndex]) {
        throw new Error(
          `Câu ${number}: phương án ${expected[optionIndex]} không đúng định dạng/thứ tự.`
        );
      }
    });

    if (!["A", "B", "C", "D"].includes(q.correct)) {
      throw new Error(`Câu ${number}: correct phải là A, B, C hoặc D.`);
    }
  });
}

function createQuizForm() {
  validateQuestions_(questions);

  const form = FormApp.create(CONFIG.title);
  form.setTitle(CONFIG.title);
  form.setDescription(CONFIG.description);
  form.setIsQuiz(true);
  form.setCollectEmail(CONFIG.collectEmail);
  form.setProgressBar(CONFIG.progressBar);
  form.setShuffleQuestions(CONFIG.shuffleQuestions);
  form.setAllowResponseEdits(CONFIG.allowResponseEdits);
  form.setConfirmationMessage(CONFIG.confirmationMessage);
  form.setShowLinkToRespondAgain(CONFIG.showLinkToRespondAgain);

  questions.forEach((q) => {
    const item = form.addMultipleChoiceItem();
    const choices = q.options.map((option) => {
      const letter = option.charAt(0).toUpperCase();
      return item.createChoice(option, letter === q.correct);
    });

    item.setTitle(q.text)
      .setChoices(choices)
      .setPoints(CONFIG.pointsPerQuestion)
      .setRequired(true);
  });

  Logger.log("Đã tạo Google Form thành công.");
  Logger.log("Số câu hỏi: %s", questions.length);
  Logger.log("Link chỉnh sửa: %s", form.getEditUrl());
  Logger.log("Link làm bài: %s", form.getPublishedUrl());

  return form.getPublishedUrl();
}

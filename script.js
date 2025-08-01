document.addEventListener("DOMContentLoaded", () => {
  const standardForm = document.getElementById("passwordForm");
  const customForm = document.getElementById("customPasswordForm");
  const resultStandard = document.getElementById("generatedPassword");
  const resultCustom = document.getElementById("result");

  if (standardForm && resultStandard) {
    standardForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const length = parseInt(document.getElementById("length").value);
      const includeUppercase =
        document.getElementById("includeUppercase").checked;
      const includeLowercase =
        document.getElementById("includeLowercase").checked;
      const includeNumbers = document.getElementById("includeNumbers").checked;
      const includeSymbols = document.getElementById("includeSymbols").checked;

      const password = generatePassword(
        length,
        includeUppercase,
        includeLowercase,
        includeNumbers,
        includeSymbols
      );
      resultStandard.textContent = `Generated Password: ${password}`;
    });

    function generatePassword(length, upper, lower, numbers, symbols) {
      const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const lowerChars = "abcdefghijklmnopqrstuvwxyz";
      const numberChars = "0123456789";
      const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";

      let allChars = "";
      if (upper) allChars += upperChars;
      if (lower) allChars += lowerChars;
      if (numbers) allChars += numberChars;
      if (symbols) allChars += symbolChars;

      if (allChars.length === 0) {
        return "Please select at least one character type.";
      }

      let password = "";
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
      }

      return password;
    }
  }

  // Custom Password Generator
  if (customForm && resultCustom) {
    customForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const keywordInput = document.getElementById("keywords").value;
      const keywords = keywordInput
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k.length > 0);

      if (keywords.length < 2) {
        resultCustom.textContent = "Please enter at least two keywords.";
        return;
      }

      const shuffled = keywords.sort(() => 0.5 - Math.random());
      const combined = shuffled.slice(0, 3).join("");
      resultCustom.textContent = `Your Custom Password: ${combined}`;
    });
  }
});

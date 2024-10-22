const cpfValidate = (value: string): boolean => {
  value = value.replace(/\D/g, "");
  if (value.length !== 11) {
    return false;
  }
  const digits = value.slice(-2);
  const firstDigit = findDigitCPF(value, 10);
  const secondDigit = findDigitCPF(value, 11);

  if (firstDigit !== Number(digits[0]) || secondDigit !== Number(digits[1])) {
    return false;
  }
  return true;
};

const findDigitCPF = (
  cpf: string,
  multiplier: 10 | 11,

): number => {
  const divisor = 11;
  let lengthValue;
  if (multiplier === 10) {
    lengthValue = cpf.length - 2;
  }
  if (multiplier === 11) {
    lengthValue = cpf.length - 1;
  }
  let total = 0;
  if (!lengthValue) {
    throw new Error("Invalid CPF");
  }
  for (let count = 0; count < lengthValue; count++) {
    total += Number(cpf[count]) * multiplier;
    multiplier--;
  }
  const rest = total % divisor;
  if (rest >= 2) {
    return divisor - rest;
  }
  return 0;
};

export default cpfValidate;

export function generateAttributes(type) {
  let str, dex, int;
  
  if (type === 'guerreiro') {
    str = Math.floor(Math.random() * 6) + 15;
    dex = Math.floor(Math.random() * 10) + 5;
    int = Math.floor(Math.random() * 8) + 1;
  } else if (type === 'mago') {
    str = Math.floor(Math.random() * 8) + 1;
    dex = Math.floor(Math.random() * 10) + 5;
    int = Math.floor(Math.random() * 6) + 15;
  } else if (type === 'ladino') {
    str = Math.floor(Math.random() * 10) + 1;
    dex = Math.floor(Math.random() * 6) + 15;
    int = Math.floor(Math.random() * 10) + 5;
  } else {
    str = 10;
    dex = 10;
    int = 10;
  }
  
  return { str, dex, int };
}

export function validateCharacter(name, attributes) {
  if (!name || name.trim() === '') {
    return { valid: false, message: 'O nome é obrigatório.' };
  }
  
  const { str, dex, int } = attributes;
  if (str < 1 || str > 20 || dex < 1 || dex > 20 || int < 1 || int > 20) {
    return { valid: false, message: 'Os atributos devem estar entre 1 e 20.' };
  }

  const sum = str + dex + int;
  if (sum > 45) {
    return { valid: false, message: 'A soma dos atributos não pode ultrapassar 45.' };
  }

  return { valid: true, message: 'Personagem válido!' };
}

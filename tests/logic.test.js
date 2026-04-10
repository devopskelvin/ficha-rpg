import { describe, it, expect } from 'vitest';
import { generateAttributes, validateCharacter } from '../src/logic.js';

describe('Logica de Atributos', () => {
  it('deve gerar atributos corretamente para guerreiro', () => {
    const attrs = generateAttributes('guerreiro');
    expect(attrs.str).toBeGreaterThanOrEqual(15);
    expect(attrs.str).toBeLessThanOrEqual(20);
    expect(attrs.dex).toBeGreaterThanOrEqual(5);
    expect(attrs.dex).toBeLessThanOrEqual(14);
    expect(attrs.int).toBeGreaterThanOrEqual(1);
    expect(attrs.int).toBeLessThanOrEqual(8);
  });

  it('deve gerar atributos corretamente para mago', () => {
    const attrs = generateAttributes('mago');
    expect(attrs.str).toBeGreaterThanOrEqual(1);
    expect(attrs.str).toBeLessThanOrEqual(8);
    expect(attrs.int).toBeGreaterThanOrEqual(15);
    expect(attrs.int).toBeLessThanOrEqual(20);
  });

  it('deve gerar atributos corretamente para ladino', () => {
    const attrs = generateAttributes('ladino');
    expect(attrs.dex).toBeGreaterThanOrEqual(15);
    expect(attrs.dex).toBeLessThanOrEqual(20);
  });

  it('deve focar em 10 para tipo desconhecido', () => {
    const attrs = generateAttributes('desconhecido');
    expect(attrs.str).toBe(10);
    expect(attrs.dex).toBe(10);
    expect(attrs.int).toBe(10);
  });
});

describe('Validação de Personagem', () => {
  it('deve invalidar personagem sem nome', () => {
    const result = validateCharacter('', { str: 10, dex: 10, int: 10 });
    expect(result.valid).toBe(false);
    expect(result.message).toBe('O nome é obrigatório.');
  });

  it('deve invalidar atributos fora do intervalo', () => {
    const result = validateCharacter('Heroi', { str: 25, dex: 10, int: 10 });
    expect(result.valid).toBe(false);
    expect(result.message).toBe('Os atributos devem estar entre 1 e 20.');
  });

  it('deve invalidar se a soma dos atributos passar de 45', () => {
    const result = validateCharacter('Heroi', { str: 20, dex: 20, int: 20 });
    expect(result.valid).toBe(false);
    expect(result.message).toBe('A soma dos atributos não pode ultrapassar 45.');
  });

  it('deve validar um personagem correto', () => {
    const result = validateCharacter('Heroi', { str: 15, dex: 14, int: 8 });
    expect(result.valid).toBe(true);
    expect(result.message).toBe('Personagem válido!');
  });
});

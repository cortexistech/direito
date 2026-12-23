import test from 'node:test';
import assert from 'node:assert/strict';
import { emailValido, formatarTelefone, linkWhatsApp, montarMensagem, telefoneValido } from '../src/lib/atendimento.ts';

test('telefone: aceita celular, fixo e prefixo 55', () => {
  assert.equal(telefoneValido('(11) 98888-7777'), '11988887777');
  assert.equal(telefoneValido('+55 11 98888-7777'), '11988887777');
  assert.equal(telefoneValido('5532224444'), '5532224444'); // DDD 55 (RS) não é código do país
  assert.equal(telefoneValido('55 55 3222-4444'), '5532224444');
});

test('telefone: rejeita incompletos e sem DDD', () => {
  for (const v of ['', '98888-7777', '1198888777', '(00) 00000-0000']) assert.equal(telefoneValido(v), null);
});

test('formata enquanto digita', () => {
  assert.equal(formatarTelefone('11'), '11');
  assert.equal(formatarTelefone('1132224444'), '(11) 3222-4444');
  assert.equal(formatarTelefone('+5511988887777'), '(11) 98888-7777');
});

test('e-mail', () => {
  assert.ok(emailValido('ana@site.com.br'));
  assert.ok(!emailValido('ana@site'));
});

test('mensagem omite vazios e sobrevive à URL do WhatsApp', () => {
  const m = montarMensagem('Olá!', [['Área', 'Família & Sucessões'], ['E-mail', ''], ['Relato', 'linha 1\nlinha 2']]);
  assert.equal(m, 'Olá!\n\nÁrea: Família & Sucessões\nRelato: linha 1\nlinha 2');
  assert.equal(new URL(linkWhatsApp('+55 11 98888-7777', m)).searchParams.get('text'), m);
});

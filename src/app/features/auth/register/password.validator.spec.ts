import { FormControl } from '@angular/forms';
import { strongPassword } from './password.validator';

describe('strongPassword', () => {
  const valid = (v: string) => strongPassword(new FormControl(v)) === null;

  it('aceita senha conforme a política do backend', () => {
    expect(valid('Senha@123')).toBe(true);
  });

  it.each(['Se@1', 'senha@123', 'SENHA@123', 'Senha@abc', 'Senha1234', 'Senha @123'])(
    'recusa %s',
    (value) => expect(valid(value)).toBe(false),
  );
});

import {formatCurrency} from '../../scripts/utils/money.js'

describe('test Suite: formatCurrency' , () =>{
  it('converts Cents into dollars' , () =>{
    expect(formatCurrency(2095)).toEqual('20.95')
  });

  it('works with 0' , () =>{
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('rounds up to the nearest cent with 2000.5' , () =>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });

  it('rounds up to the nearest cent with 2000.4' , () => {
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });

  it('works with neagtive number' , ()=>{
    expect(formatCurrency(-500)).toEqual('-5.00');
  });

});
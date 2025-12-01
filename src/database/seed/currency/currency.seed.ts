import currency from 'currency-codes';
import { CurrencyEntity } from '../../../finance/currency.entity';
import { DataSource } from 'typeorm';

export async function loadCurrency(dataSource: DataSource) {
  const currencyRepo = dataSource.getRepository(CurrencyEntity);

  const currencyCount = await currencyRepo.count();

  if (currencyCount > 0) return;

  // console.log('Starting Loading Currencies');

  const all = currency.codes(); // ['USD', 'EUR', 'EGP', ...]
  const details = currency.data; // full info including name, number, and countries

  const currencyEntities: CurrencyEntity[] = [];
  for (const currency of all) {
    const currencyDetails = details.find((c) => c.code === currency);
    const CurrencyEntity = currencyRepo.create({
      name: currencyDetails?.currency,
      symbol: currencyDetails?.code,
    });
    currencyEntities.push(CurrencyEntity);
  }

  await currencyRepo.save(currencyEntities);
}

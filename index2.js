let user = 'vova';
let orderOwner = 'vova';

if (user === orderOwner || user === 'admin') {
  console.log('Редактирование разрешено');
} else {
  console.log('Заказ нельзя редактировать');
}

# React Temel Kavramlar ve Örnekler

## 1️⃣ useState nedir?
- React’te bir bileşenin içinde değişken tutmak ve değiştiğinde ekranı otomatik güncellemek için kullanılan hook’tur.
- Örnek: 
  const [count, setCount] = useState(0);
  // count = mevcut değer
  // setCount(newValue) = değeri değiştirir ve ekranı günceller

## 2️⃣ Event (onClick) nedir?
- Kullanıcı etkileşimlerine tepki vermek için kullanılır.
- Örnek:
  <button onClick={increase}>Arttır</button>
  // Butona tıklanınca increase fonksiyonu çalışır

## 3️⃣ Function component içinde fonksiyonlar nasıl tanımlanır ve kullanılır?
- Bileşen içinde fonksiyonlar tanımlayarak olaylara tepki verebiliriz.
- Örnek:
  const increase = () => setCount(count + 1);
  // Arrow function kullanımı
  // increase fonksiyonu buton tıklama olayında çağrılır

## 4️⃣ Props ile veri bileşenlere nasıl gönderilir?
- Bir bileşenden diğerine veri aktarmak için props kullanılır.
- Örnek:
  <Counter theme={theme} />
  // Counter bileşeninde:
  function Counter({ theme }) { ... }
  // Artık Counter içinde theme değişkeni kullanılabilir


### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

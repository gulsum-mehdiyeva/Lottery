function lottery(basvuranlar) {
  const kazananlar = [];
  kazananlar.push(basvuranlar[0]); // İlk başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[1]); // İkinci başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[2]); // Üçüncü başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[3]); // Dördüncü başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[4]); // Beşinci başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[9]); // Onuncu başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[19]); // Yirminci başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[29]); // Otuzuncu başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[39]); // Kırkıncı başvuranı kazanan olarak ekle
  kazananlar.push(basvuranlar[49]); // Ellinci başvuranı kazanan olarak ekle
  basvuranlar.splice(49, 1); // 50. kazanani basvuranlardan çıkar
  basvuranlar.splice(39, 1); // 40. kazanani basvuranlardan çıkar
  basvuranlar.splice(29, 1); // 30. kazanani basvuranlardan çıkar
  basvuranlar.splice(19, 1); // 20. kazanani basvuranlardan çıkar
  basvuranlar.splice(9, 1); // 10. kazanani basvuranlardan çıkar
  basvuranlar.splice(0,5); // İlk 5 kazanani basvuranlardan çıkar
  const digerBasvuranlar = basvuranlar.length;
  const rastgeleIndex = Math.floor(Math.random() * digerBasvuranlar);
  kazananlar.push(basvuranlar[rastgeleIndex]); // Rastgele bir başvuranı kazanan olarak ekle 
  return kazananlar;
  }
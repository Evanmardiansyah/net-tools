// 1. Fungsi Cek Public IP
async function getPublicIP() {
    const display = document.getElementById('ip-display');
    display.innerText = "Fetching...";
    try {
        // Menggunakan API gratis dari ipify
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        display.innerText = data.ip;
    } catch (error) {
        display.innerText = "Error fetching IP";
    }
}

// 2. Fungsi SSID Converter (Sesuai Request User)
function convertSSID() {
    let input = document.getElementById('ssidInput').value.toLowerCase();
    
    // Rumus Konversi:
    // fh -> wlan
    // a=5, b=4, c=3, d=2, e=1, f=0
    // 6=9, 7=8, 8=7, 9=6
    
    // Langkah 1: Ganti kata 'fh' jadi 'wlan' dulu
    let result = input.replace(/fh/g, "wlan");

    // Langkah 2: Mapping karakter huruf ke angka & angka ke angka
    let chars = result.split('');
    let convertedChars = chars.map(char => {
        switch(char) {
            case 'a': return '5';
            case 'b': return '4';
            case 'c': return '3';
            case 'd': return '2';
            case 'e': return '1';
            case 'f': return '0'; // Hati-hati, f di sini f tunggal, bukan bagian dari fh
            case '6': return '9';
            case '7': return '8';
            case '8': return '7';
            case '9': return '6';
            default: return char; // Jika tidak ada di rumus, biarkan tetap
        }
    });

    let finalResult = convertedChars.join('');
    document.getElementById('ssidResult').innerText = finalResult;
}

// 3. Fungsi Simple Subnet Calculator
function calcSubnet() {
    const cidr = parseInt(document.getElementById('cidrInput').value);
    const resultBox = document.getElementById('subnetResult');

    if (!cidr || cidr < 1 || cidr > 32) {
        resultBox.innerText = "Masukkan CIDR antara 1 - 32";
        return;
    }

    // Rumus Host: 2 pangkat (32 - CIDR) - 2
    // -2 digunakan untuk Network ID & Broadcast IP
    let hostBits = 32 - cidr;
    let totalIP = Math.pow(2, hostBits);
    let usableHosts = totalIP - 2;

    if (usableHosts < 0) usableHosts = 0; // Untuk /31 dan /32

    resultBox.innerHTML = `
        Prefix: /${cidr} <br>
        Total IP: ${totalIP.toLocaleString()} <br>
        <strong>Usable Hosts: ${usableHosts.toLocaleString()}</strong>
    `;
}

// Jalankan Cek IP saat web pertama kali dibuka
getPublicIP();
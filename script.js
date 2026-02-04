let map;

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: -21.124722, lng: -51.838333 },
    zoom: 7,
  });

  loadMarkersFromCSV();
}

async function loadMarkersFromCSV() {
  const url =
    "https://docs.google.com/spreadsheets/d/1QNSme0MaOerRwf1zTfvgc6JqkzKIyTOpd_SReWcRl2w/export?format=csv";

  Papa.parse(url, {
    download: true,
    header: true, // 👈 USA O NOME DAS COLUNAS
    skipEmptyLines: true,
    complete: function (results) {
      results.data.forEach(row => {

        const lat = parseFloat(row.lat);
        const lng = parseFloat(row.lng);

        if (isNaN(lat) || isNaN(lng)) return;

        createMarker({
          lat,
          lng,
          title: row.title,
          location: row.location,
          caracteristicas: row.caracteristicas,
          soil: row.soil,
          risks: row.risks,
          responsavel: row.responsavel
        });
      });
    }
  });
}

function createMarker(data) {
  const marker = new google.maps.Marker({
    map,
    position: { lat: data.lat, lng: data.lng },
    title: data.title,
       icon: {
      url: "unerathed.svg", // caminho da imagem
      scaledSize: new google.maps.Size(50, 50), // tamanho
      anchor: new google.maps.Point(20, 40) // ponto de ancoragem
    }
  });

  marker.addListener("click", () => {
    openSidebar(data);
  });
}

function openSidebar(data) {
  document.getElementById("siteTitle").innerText = data.title;
  document.getElementById("sitecaracteristicas").innerText = data.caracteristicas;
  document.getElementById("siteLocation").innerText = data.location;
  document.getElementById("siteSoil").innerText = data.soil;
  document.getElementById("siteRisks").innerText = data.risks;
  document.getElementById("siteResponsável").innerText = data.responsavel;

  document.getElementById("sidebar").classList.add("open");
}

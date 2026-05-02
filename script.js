const demoData = {
      workshop: {
        title: "BengkelFlow Preview",
        heading: "Operasional Bengkel",
        subheading: "Servis, stok, dan kas harian",
        status: "+18% minggu ini",
        side: ["Overview", "Servis", "Sparepart", "Invoice"],
        labels: ["Omzet", "Servis selesai", "Stok menipis"],
        values: ["Rp4,8jt", "18", "7"],
        chartTitle: "Penjualan Mingguan",
        chartMeta: "stabil",
        bars: [42, 58, 50, 76, 92, 68, 82],
        actions: [
          ["S", "Ganti oli", "4 antrean"],
          ["R", "Restock busi", "stok rendah"],
          ["K", "Tutup kas", "17.00 WIB"]
        ]
      },
      food: {
        title: "WarungLedger Preview",
        heading: "Cashflow Kedai",
        subheading: "Penjualan, bahan, dan margin",
        status: "+12% bulan ini",
        side: ["Overview", "Penjualan", "Bahan", "Kas"],
        labels: ["Penjualan", "Margin", "Bahan habis"],
        values: ["Rp2,3jt", "34%", "5"],
        chartTitle: "Revenue Harian",
        chartMeta: "ramai sore",
        bars: [36, 44, 62, 57, 80, 74, 88],
        actions: [
          ["B", "Beli bahan", "ayam & saus"],
          ["M", "Cek margin", "menu best seller"],
          ["K", "Rekap kas", "shift malam"]
        ]
      },
      stock: {
        title: "StockMate Preview",
        heading: "Inventory UMKM",
        subheading: "Stok masuk, keluar, dan reorder",
        status: "24 SKU aktif",
        side: ["Overview", "Barang", "Supplier", "Reorder"],
        labels: ["SKU aktif", "Stok rendah", "Supplier"],
        values: ["124", "12", "8"],
        chartTitle: "Pergerakan Stok",
        chartMeta: "reorder siap",
        bars: [64, 52, 70, 48, 84, 60, 76],
        actions: [
          ["R", "Reorder sabun", "sisa 6 pcs"],
          ["S", "Update supplier", "harga baru"],
          ["L", "Laporan stok", "akhir minggu"]
        ]
      }
    };

    const tabs = document.querySelectorAll(".demo-tab");
    const demoTitle = document.querySelector("#demoTitle");
    const demoHeading = document.querySelector("#demoHeading");
    const demoSubheading = document.querySelector("#demoSubheading");
    const demoStatus = document.querySelector("#demoStatus");
    const demoSide = document.querySelector("#demoSide");
    const demoLabels = [
      document.querySelector("#demoLabelOne"),
      document.querySelector("#demoLabelTwo"),
      document.querySelector("#demoLabelThree")
    ];
    const demoValues = [
      document.querySelector("#demoValueOne"),
      document.querySelector("#demoValueTwo"),
      document.querySelector("#demoValueThree")
    ];
    const demoChartTitle = document.querySelector("#demoChartTitle");
    const demoChartMeta = document.querySelector("#demoChartMeta");
    const demoBars = document.querySelector("#demoBars");
    const demoList = document.querySelector("#demoList");
    const demoActionCount = document.querySelector("#demoActionCount");

    function renderDemo(key) {
      const data = demoData[key];
      demoTitle.textContent = data.title;
      demoHeading.textContent = data.heading;
      demoSubheading.textContent = data.subheading;
      demoStatus.textContent = data.status;
      demoChartTitle.textContent = data.chartTitle;
      demoChartMeta.textContent = data.chartMeta;
      demoActionCount.textContent = data.actions.length;

      demoLabels.forEach((label, index) => {
        label.textContent = data.labels[index];
        demoValues[index].textContent = data.values[index];
      });

      demoSide.innerHTML = data.side.map((item, index) => `
        <div class="side-item ${index === 0 ? "active" : ""}"><span class="side-dot"></span>${item}</div>
      `).join("");

      demoBars.innerHTML = data.bars.map((height) => `
        <span class="bar" style="height:${height}%"></span>
      `).join("");

      demoList.innerHTML = data.actions.map(([icon, title, detail]) => `
        <div class="mini-row">
          <span class="mini-icon">${icon}</span>
          <div><strong>${title}</strong><span>${detail}</span></div>
        </div>
      `).join("");
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((item) => item.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        renderDemo(tab.dataset.demo);
      });
    });

    const consultationForm = document.querySelector("#consultationForm");

    if (consultationForm) {
      consultationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(consultationForm);
        const name = formData.get("Nama") || "-";
        const business = formData.get("Jenis usaha") || "-";
        const contact = formData.get("Kontak") || "-";
        const problem = formData.get("Masalah utama") || "-";

        const message = [
          "Halo Intan Labs, saya ingin konsultasi.",
          "",
          `Nama: ${name}`,
          `Jenis usaha: ${business}`,
          `Kontak: ${contact}`,
          `Masalah utama: ${problem}`
        ].join("\n");

        const whatsappUrl = `https://wa.me/6282398819198?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      });
    }


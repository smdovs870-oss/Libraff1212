import { getBookByID } from "./service.js";

const detailCard = document.getElementById("detailCard");

const query = location.search;
const id = new URLSearchParams(query).get("id");
console.log("Query ID:", id); 

async function useFetch() {
  if (!id) {
    detailCard.innerHTML = `<p class="text-red-500">Kitab ID-si tapılmadı. Zəhmət olmasa, ana səhifəyə qayıdın.</p>`;
    console.error("No ID provided in query params");
    return;
  }

  const data = await getBookByID(id);

  if (!data) {
    detailCard.innerHTML = `<p class="text-red-500">Kitab məlumatları tapılmadı. ID: ${id}</p>`;
    return;
  }

  printCardDet(data);
}
  
useFetch();

function printCardDet(bookObj) {
  detailCard.innerHTML = `
    <div class="flex flex-col lg:flex-row items-start lg:space-x-8 p-6 lg:p-12">
      <div class="flex-shrink-0 mb-6 lg:mb-0">
        <img src="${bookObj.image}" alt="${bookObj.name}" class="w-full lg:w-96 rounded-lg shadow-xl" />
      </div>

      <div class="flex-grow">
        <div class="text-xs text-gray-500 mb-4">
          Əsas səhifə / Kitab / Qeyri-bədi ədəbiyyat / Psixologiya / Qadın kimi davran kişi kimi düşün
        </div>
        <div class="space-y-4">
          <div class="flex justify-end text-sm text-gray-500">
            Kod: <span class="ml-2">${bookObj.code || '2000052527966'}</span>
          </div>
          <h1 class="text-3xl font-bold">${bookObj.name}</h1>
          <p class="text-gray-600">Stiv Harvi</p>
          <div class="flex items-center space-x-2 my-4">
            <span class="text-2xl font-semibold text-red-600">${bookObj.price || '6.00'} ₼</span>
            <span class="text-gray-500 line-through">${bookObj.oldPrice || '7.50'} ₼</span>
            <span class="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-20%</span>
          </div>
          <button class="w-full lg:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg shadow-md flex items-center justify-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.27 3 12.016 3 13a1 1 0 100 2h1a1 1 0 100-2h1.615l.935-3.742a.25.25 0 00.003-.01l.933-3.732a.25.25 0 00-.003-.01L8.385 4H10a1 1 0 000-2H6.555L6.25 1.554a.996.996 0 00-.01-.042l-1.358-5.43.893-.892A2.997 2.997 0 005.615 1z" />
            </svg>
            <span>Səbətə əlavə et</span>
          </button>
          
          <div class="flex items-center space-x-4 text-gray-600 my-4">
            <div class="flex items-center space-x-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span>Seçilmiş</span>
            </div>
            <div class="flex items-center space-x-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9.228a.5.5 0 01.707 0l2.122 2.121a.5.5 0 010 .707l-2.122 2.122a.5.5 0 01-.707 0L6.72 13.56a.5.5 0 010-.707l2.12-2.121a.5.5 0 01.707 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.772 9.228a.5.5 0 01-.707 0l-2.122 2.121a.5.5 0 010 .707l2.122 2.122a.5.5 0 01.707 0L17.28 13.56a.5.5 0 010-.707l-2.12-2.121a.5.5 0 01-.707 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
              </svg>
              <span>Sizə necə kömək edə bilərik?</span>
            </div>
          </div>
          
          <div class="border-t pt-4">
            <h3 class="font-bold text-lg mb-2">Çatdırılma haqqında</h3>
            <p class="text-sm text-gray-600 mb-2">
              Bakı şəhəri üçün təxmini müddət və qiymətlər.
            </p>
            <ul class="text-sm text-gray-600 space-y-2">
              <li class="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Mağazadan təhvil alma — <span class="font-semibold text-green-600">pulsuz</span>.</span>
              </li>
              <li class="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Kuryer ilə — operator təsdiqindən sonra <span class="font-semibold">24 saat ərzində</span>. 3.0 AZN və sifarişlərdə — <span class="font-semibold text-green-600">pulsuz</span>.</span>
              </li>
              <li class="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21v-8.25m0 0v-8.25m0 0a2.25 2.25 0 012.25 2.25v6a2.25 2.25 0 01-2.25 2.25H9a2.25 2.25 0 01-2.25-2.25v-6a2.25 2.25 0 012.25-2.25h3.75z" />
                </svg>
                <span>Bölgələrə çatdırılma <span class="font-semibold">3-5 iş günü</span> ərzində.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}
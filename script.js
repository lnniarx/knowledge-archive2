
// ===== 知識藏：首頁功能 =====

// 取得首頁統計區域
// 載入儲存的知識資料
const savedKnowledge = localStorage.getItem("knowledgeData");

if (savedKnowledge) {
    knowledgeData = JSON.parse(savedKnowledge);
}

const statCards = document.querySelectorAll(".stat-card");

// 計算知識總數
const totalKnowledge = knowledgeData.length;

// 計算不同分類數量
const categories = [
    ...new Set(knowledgeData.map(function(item) {
        return item.category;
    }))
];

// 計算收藏數量
const favoriteCount = knowledgeData.filter(function(data) {
    return data.favorite === true;
}).length;

// 更新首頁統計數字
statCards[0].querySelector("strong").textContent = totalKnowledge;

statCards[1].querySelector("strong").textContent = categories.length;

statCards[2].querySelector("strong").textContent = favoriteCount;


// ===== 顯示最近收錄 =====

function displayRecentKnowledge() {
    const recentContainer = document.querySelector(".empty-state");

    recentContainer.innerHTML = "";

    const recentItems = knowledgeData.slice(0, 3);

    recentItems.forEach(function(item) {
        recentContainer.innerHTML += `
            <article class="recent-card">
                <span>${item.category}</span>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </article>
        `;
    });
}

// 執行首頁資料顯示
displayRecentKnowledge();

// ===== 知識庫顯示功能 =====

function displayKnowledge(data) {
    const knowledgeList = document.getElementById("knowledgeList");
console.log("知識容器：", knowledgeList);
    knowledgeList.innerHTML = "";

    if (data.length === 0) {
        knowledgeList.innerHTML = `
            <p class="no-results">找不到符合條件的知識資料。</p>
        `;
        return;
    }

    data.forEach(function(item) {
        knowledgeList.innerHTML += `
            <article class="knowledge-card" data-id="${item.id}">
                <span class="category-label">${item.category}</span>

                <h4>${item.title}</h4>

                <p>${item.description}</p>

                <div class="tag-list">
                    ${item.tags.map(function(tag) {
                        return `<span class="tag">${tag}</span>`;
                    }).join("")}
                </div>
            </article>
        `;
    });
}

// 顯示全部知識
displayKnowledge(knowledgeData);
statCards[0].querySelector("strong").textContent = knowledgeData.length;
// 更新首頁統計
statCards[0].querySelector("strong").textContent = knowledgeData.length;
statCards[1].querySelector("strong").textContent = [
    ...new Set(knowledgeData.map(function(item) {
        return item.category;
    }))
].length;
statCards[1].querySelector("strong").textContent = [
    ...new Set(knowledgeData.map(function(item) {
        return item.category;
    }))
].length;
statCards[2].querySelector("strong").textContent =
    knowledgeData.filter(function(item) {
        return item.favorite === true;
    }).length;
statCards[2].querySelector("strong").textContent =
    knowledgeData.filter(function(item) {
        return item.favorite === true;
    }).length;

// ===== 搜尋與分類篩選 =====

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// 建立分類選單
const allCategories = [
    ...new Set(knowledgeData.map(function(item) {
        return item.category;
    }))
];

allCategories.forEach(function(category) {
    categoryFilter.innerHTML += `
        <option value="${category}">${category}</option>
    `;
});

// 更新搜尋結果
function updateKnowledgeResults() {
    const keyword = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredData = knowledgeData.filter(function(item) {
        const searchableText = [
            item.title,
            item.description,
            item.content,
            ...item.tags
        ].join(" ").toLowerCase();

        const matchesKeyword = searchableText.includes(keyword);

        const matchesCategory =
            selectedCategory === "" ||
            item.category === selectedCategory;

        return matchesKeyword && matchesCategory;
    });

    displayKnowledge(filteredData);
}

// 監聽搜尋輸入
searchInput.addEventListener("input", updateKnowledgeResults);

// 監聽分類選單
categoryFilter.addEventListener("change", updateKnowledgeResults);

// ===== 開啟知識詳細資訊 =====

const knowledgeModal = document.getElementById("knowledgeModal");
let currentKnowledgeId = null;

const favoriteButton = document.getElementById("favoriteButton");
const deleteKnowledgeButton = document.getElementById("deleteKnowledgeButton");
const editKnowledgeButton = document.getElementById("editKnowledgeButton");
let editingKnowledgeId = null;
favoriteButton.addEventListener("click", function() {
    const item = knowledgeData.find(function(data) {
        return data.id === currentKnowledgeId;
    });

    if (!item) return;
    item.favorite = !item.favorite;
    localStorage.setItem("knowledgeData", JSON.stringify(knowledgeData));
    displayKnowledge(knowledgeData);
    favoriteButton.textContent = item.favorite
        ? "★ 已收藏"
        : "☆ 加入收藏";
        statCards[2].querySelector("strong").textContent =
    knowledgeData.filter(function(data) {
        return data.favorite === true;
    }).length;
});
deleteKnowledgeButton.addEventListener("click", function() {
    const confirmDelete = confirm("確定要刪除這筆知識嗎？");

    if (!confirmDelete) return;
    knowledgeModal.classList.remove("active");

    knowledgeData = knowledgeData.filter(function(item) {
        return item.id !== currentKnowledgeId;
    });

    localStorage.setItem("knowledgeData", JSON.stringify(knowledgeData));

    displayKnowledge(knowledgeData);

    // 更新首頁統計
    statCards[0].querySelector("strong").textContent = knowledgeData.length;

    statCards[1].querySelector("strong").textContent = [
        ...new Set(knowledgeData.map(function(item) {
            return item.category;
        }))
    ].length;

    statCards[2].querySelector("strong").textContent =
        knowledgeData.filter(function(item) {
            return item.favorite === true;
        }).length;

    // 關閉詳細資訊視窗
});
localStorage.setItem("knowledgeData", JSON.stringify(knowledgeData));
displayKnowledge(knowledgeData);


statCards[2].querySelector("strong").textContent = favoriteCount;
function openKnowledgeDetail(id) {
    currentKnowledgeId = id;
    const item = knowledgeData.find(function(data) {
        return data.id === id;
    });

    if (!item) return;

    document.getElementById("detailCategory").textContent = item.category;
    document.getElementById("detailTitle").textContent = item.title;
    const favoriteButton = document.getElementById("favoriteButton");

favoriteButton.textContent = item.favorite
    ? "★ 已收藏"
    : "☆ 加入收藏";
    document.getElementById("detailDescription").textContent = item.description;
    document.getElementById("detailContent").textContent = item.content;

    document.getElementById("detailTags").innerHTML = item.tags.map(function(tag) {
        return `<span class="detail-tag">${tag}</span>`;
    }).join("");

    knowledgeModal.classList.add("active");
   
}

// 點擊知識卡片
document.getElementById("knowledgeList").addEventListener("click", function(event) {
    const card = event.target.closest(".knowledge-card");

    if (!card) return;

    const id = Number(card.dataset.id);

    openKnowledgeDetail(id);
   editKnowledgeButton.addEventListener("click", function() {
    editingKnowledgeId = currentKnowledgeId;

    const item = knowledgeData.find(function(data) {
        return data.id === editingKnowledgeId;
    });

    if (!item) return;

    knowledgeTitleInput.value = item.title;
    knowledgeCategoryInput.value = item.category;
    knowledgeTagsInput.value = item.tags.join("、");
    knowledgeDescriptionInput.value = item.description;
    knowledgeContentInput.value = item.content;

    knowledgeModal.classList.remove("active");
    addKnowledgeModal.classList.add("active");
});
});
// ===== 關閉知識詳細資訊 =====

const closeModal = document.getElementById("closeModal");

// 點擊 X 按鈕關閉
closeModal.addEventListener("click", function() {
    knowledgeModal.classList.remove("active");
});

// 點擊視窗外部關閉
knowledgeModal.addEventListener("click", function(event) {
    if (event.target === knowledgeModal) {
        knowledgeModal.classList.remove("active");
    }
});

// 按下 ESC 關閉
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        knowledgeModal.classList.remove("active");
    }
});

// 新增知識按鈕
const addKnowledgeButton = document.getElementById("addKnowledgeButton");
const addKnowledgeModal = document.getElementById("addKnowledgeModal");
const saveKnowledgeButton = document.getElementById("saveKnowledgeButton");
const knowledgeDescriptionInput = document.getElementById("knowledgeDescription");
const knowledgeContentInput = document.getElementById("knowledgeContent");
const knowledgeTitleInput = document.getElementById("knowledgeTitle");
const knowledgeCategoryInput = document.getElementById("knowledgeCategory");
const knowledgeTagsInput = document.getElementById("knowledgeTags");
const closeAddModal = document.getElementById("closeAddModal");
saveKnowledgeButton.addEventListener("click", function() {
    
    if (
    knowledgeTitleInput.value.trim() === "" ||
    knowledgeCategoryInput.value === "" ||
    knowledgeDescriptionInput.value.trim() === "" ||
    knowledgeContentInput.value.trim() === ""
) {
    alert("請填寫標題、分類、簡介和完整內容。");
    return;
}
  const updatedData = {
    title: knowledgeTitleInput.value,
    category: knowledgeCategoryInput.value,
    tags: knowledgeTagsInput.value
        .split("、")
        .map(function(tag) {
            return tag.trim();
        })
        .filter(function(tag) {
            return tag !== "";
        }),
    description: knowledgeDescriptionInput.value,
    content: knowledgeContentInput.value
};

if (editingKnowledgeId !== null) {
    const item = knowledgeData.find(function(data) {
        return data.id === editingKnowledgeId;
    });

    if (item) {
        item.title = updatedData.title;
        item.category = updatedData.category;
        item.tags = updatedData.tags;
        item.description = updatedData.description;
        item.content = updatedData.content;
    }
} else {
    const newKnowledge = {
        id: Date.now(),
        ...updatedData,
        favorite: false
    };

    knowledgeData.push(newKnowledge);
}

localStorage.setItem("knowledgeData", JSON.stringify(knowledgeData));
displayKnowledge(knowledgeData);
statCards[0].querySelector("strong").textContent = knowledgeData.length;
statCards[1].querySelector("strong").textContent = [
    ...new Set(knowledgeData.map(function(item) {
        return item.category;
    }))
].length;
statCards[2].querySelector("strong").textContent =
    knowledgeData.filter(function(item) {
        return item.favorite === true;
    }).length;
    addKnowledgeModal.classList.remove("active");

// 更新首頁統計
statCards[0].querySelector("strong").textContent = knowledgeData.length;

statCards[1].querySelector("strong").textContent = [
    ...new Set(knowledgeData.map(function(item) {
        return item.category;
    }))
].length;

statCards[2].querySelector("strong").textContent =
    knowledgeData.filter(function(item) {
        return item.favorite === true;
    }).length;

// 關閉新增視窗
addKnowledgeModal.classList.remove("active");
editingKnowledgeId = null;

// 清空表單
knowledgeTitleInput.value = "";
knowledgeCategoryInput.value = "";
knowledgeTagsInput.value = "";
knowledgeDescriptionInput.value = "";
knowledgeContentInput.value = "";
});
closeAddModal.addEventListener("click", function() {
    addKnowledgeModal.classList.remove("active");
    knowledgeTitleInput.value = "";
    knowledgeCategoryInput.value = "";
    knowledgeTagsInput.value = "";
    knowledgeDescriptionInput.value = "";
    knowledgeContentInput.value = "";
});
addKnowledgeButton.addEventListener("click", function() {
    editingKnowledgeId = null;

    knowledgeTitleInput.value = "";
    knowledgeCategoryInput.value = "";
    knowledgeTagsInput.value = "";
    knowledgeDescriptionInput.value = "";
    knowledgeContentInput.value = "";

    addKnowledgeModal.classList.add("active");
});
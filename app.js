
const sidebar = document.getElementById('sidebar');
const toggleIcon = document.getElementById('toggleIcon');

toggleIcon.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});


const rightSidebar = document.getElementById("noticeSidebar");
const closeSidebar = document.getElementById("closeSidebar");
const openSidebar = document.getElementById("openSidebar");

closeSidebar.addEventListener("click", () => {
  rightSidebar.classList.add("hidden");
  openSidebar.classList.remove("hidden");
});

openSidebar.addEventListener("click", () => {
  rightSidebar.classList.remove("hidden");
  openSidebar.classList.add("hidden");
});


// JSON DATA 
const projectData = {
  "title": "Technical Project Management",
  "tasks": [
    {
      "task_id": 18882,
      "task_title": "Explore the world of management",
      "task_description":
        "As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
      "assets": [
        {
          "asset_id": 18883,
          "asset_title": "Technical Project Management",
          "asset_description":
            "Story of Alignment Scope Of Agility Specific Accountable Staggering Approach",
          "asset_content": "https://www.youtube.com/embed/TiMRwri1xJ8",
          "asset_type": "display_asset",
          "asset_content_type": "video"
        },
        {
          "asset_id": 18884,
          "asset_title": "Threadbuild",
          "asset_description":
            "Watch the video and thread build, and jot out key threads while watching that video.",
          "asset_type": "input_asset",
          "asset_content_type": "threadbuilder"
        },
        {
          "asset_id": 18885,
          "asset_title": "Structure you pointers",
          "asset_description":
            "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",
          "asset_type": "input_asset",
          "asset_content_type": "article"
        },
        {
          "asset_id": 18886,
          "asset_title": "4SA Method",
          "asset_description": "To explore more read more",
          "asset_content":
            "https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-1671715937878",
          "asset_type": "display_asset",
          "asset_content_type": "article"
        }
      ]
    }
  ]
};

// REUSABLE COMPONENT 
function createAssetCard(asset) {
  const container = document.createElement("div");
  container.classList.add("asset-card");

  const header = document.createElement("h4");
  header.textContent = asset.asset_title;
  header.classList.add("asset-header");

  const infoIcon = document.createElement("i");
  infoIcon.classList.add("bi", "bi-info-circle-fill");
  header.appendChild(infoIcon);

  const desc = document.createElement("p");
  desc.innerHTML = `<b>Description :</b> ${asset.asset_description}`;

  let content;
  if (asset.asset_content_type === "video") {
    content = document.createElement("iframe");
    content.src = asset.asset_content.trim();
    content.width = "100%";
    content.height = "250";
    content.allowFullscreen = true;
    content.style.borderRadius = "8px";
  } else if (asset.asset_content_type === "threadbuilder") {
    content = document.createElement("div");
    content.innerHTML = `
      <div class="thread">
        <i class="bi bi-chevron-up"></i>
        <h1>Thread A</h1>
      </div>
      <div class="subField">
        <div class="subThread1">
          Sub Thread 1
          <input type="text" placeholder="Enter Text Here">
        </div>
        <div class="subThread2">
          Sub Interpretation 1
          <input type="text" placeholder="Enter Text Here">
        </div>
      </div>
      <div class="actionsRow">
        <div class="cardIcons">
          <i class="bi bi-lightbulb-fill"></i>
          <i class="bi bi-chat-left-text-fill"></i>
          <i class="bi bi-question-circle-fill"></i>
        </div>
        <div class="dropdowns">
          <div class="dropdownItem">
            Select Category
            <i class="bi bi-chevron-down"></i>
          </div>
          <div class="dropdownItem">
            Select Process
            <i class="bi bi-chevron-down"></i>
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-primary">+ Sub thread</button>
      <div class="lastTextfield">
        <h4>Summary for Thread A</h4>
        <input type="text" placeholder="Enter Text Here">
      </div>
    `;
  } else if (asset.asset_content_type === "article") {
    content = document.createElement("div");
    content.innerHTML = `
      <div class="fourthdiv">
        <span>Title</span>
        <div class="small-div"></div>
        <span>Content</span>
        <div class="big-div">
          <div class="menu-bar">
            <a>File</a><a>Edit</a><a>View</a><a>Insert</a><a>Format</a><a>Tools</a><a>Help</a>
          </div>
          <div class="toolbar">
            <i class="bi bi-arrow-90deg-left"></i>
            <i class="bi bi-arrow-90deg-right"></i>
            <i class="bi bi-arrows-fullscreen"></i>
            <span>Paragraph</span>
            <i class="bi bi-three-dots"></i>
          </div>
          <div class="bottomSpace"></div>
        </div>
      </div>
    `;
  } else {
    content = document.createElement("p");
    content.textContent = "Unsupported content type.";
  }

  container.appendChild(header);
  container.appendChild(desc);
  container.appendChild(content);

  container.style.backgroundColor = "#fff";
  container.style.padding = "20px";
  container.style.margin = "20px 0";
  container.style.borderRadius = "10px";
  container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";

  return container;
}

//  RENDER FUNCTION 
function renderAssets(task) {
  const assetsContainer = document.getElementById("assetsContainer");
  assetsContainer.innerHTML = ""; 

  task.assets.forEach((asset) => {
    const card = createAssetCard(asset);
    assetsContainer.appendChild(card);
  });
}

//  MAIN 
const currentTask = projectData.tasks[0]; 
renderAssets(currentTask);


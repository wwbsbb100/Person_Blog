// - 通用侧边栏（所有页面引入这个文件）
function Sidebar() {
    // 1. 侧边栏的HTML结构
    const sidebarHtml = `
        <div class="sidebar">
            <h3>侧边栏</h3>
            <ul>
                <li><a href="index.html">首页</a></li>
                <li><a href="data.html">数据</a></li>
            </ul>
        </div>
    `;

    // 2. 侧边栏的样式（直接插入到页面head里）
    const sidebarStyle = `
        <style>
            .sidebar {
                width: 200px;
                border-right: 1px solid #eee;
                padding: 10px;
                height: 100vh;
                box-sizing: border-box;
            }
            .sidebar ul {
                list-style: none;
                padding: 0;
            }
            .sidebar li {
                margin: 10px 0;
            }
            .sidebar a {
                text-decoration: none;
                color: #333;
            }
            .sidebar a:hover {
                color: #007bff;
            }
        </style>
    `;

    // 3. 把样式插入到页面头部
    document.head.insertAdjacentHTML('beforeend', sidebarStyle);
    
    // 4. 把侧边栏插入到容器里
    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) {
        sidebarContainer.innerHTML = sidebarHtml;
    }
}

// 页面加载完成后渲染侧边栏
window.onload = Sidebar;
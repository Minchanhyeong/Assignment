const STORAGE_KEY = 'abap_board_data';

// 1. 초기 데이터 세팅
function initDummyData() {
    const existingData = localStorage.getItem(STORAGE_KEY);
    if (!existingData) {
        const dummyPosts = [
            {
                id: 1710000000001,
                category: "Class",
                title: "CL_GUI_FRONTEND_SERVICE => CLIPBOARD_IMPORT",
                author: "SCOPE팀",
                date: "2026-03-15",
                content: "[시그니처, 예외객체, 타입, 설명]\n사용자의 PC(클라이언트) 클립보드에 복사된 텍스트 데이터를 SAP 시스템의 인터널 테이블로 가져오는 메소드입니다.\n\n[예제 코드, 주석]\nDATA: lt_clip TYPE STANDARD TABLE OF char255.\n\nCALL METHOD cl_gui_frontend_services=>clipboard_import\n  IMPORTING\n    data                 = lt_clip\n  EXCEPTIONS\n    cntl_error           = 1\n    error_no_gui         = 2\n    not_supported_by_gui = 3.\n\n[결과 화면, 설명, 주의 사항]\n엑셀에서 복사한 여러 줄의 데이터를 ALV Grid 등에 붙여넣기 기능으로 구현할 때 매우 유용합니다. 클립보드 데이터 길이에 주의해야 합니다."
            },
            {
                id: 1710000000002,
                category: "Class",
                title: "CL_GUI_FRONTEND_SERVICE => GUI_UPLOAD",
                author: "SCOPE팀",
                date: "2026-03-15",
                content: "[시그니처, 예외객체, 타입, 설명]\n사용자 PC의 로컬 파일(TXT, CSV, 엑셀 등)을 읽어들여 SAP 인터널 테이블로 업로드하는 표준 메소드입니다.\n\n[예제 코드, 주석]\nDATA: lt_data TYPE TABLE OF string.\n\nCALL METHOD cl_gui_frontend_services=>gui_upload\n  EXPORTING\n    filename                = 'C:\\temp\\upload.txt'\n    filetype                = 'ASC'\n  CHANGING\n    data_tab                = lt_data\n  EXCEPTIONS\n    file_open_error         = 1.\n\n[결과 화면, 설명, 주의 사항]\n과거의 WS_UPLOAD 함수를 대체하는 최신 권장 메소드입니다. 파일 경로 지정 시 string 타입 변환에 유의하세요."
            },
            {
                id: 1710000000003,
                category: "Class",
                title: "CL_GUI_ALV_GRID => GET_CURRENT_CELL",
                author: "SCOPE팀",
                date: "2026-03-15",
                content: "[시그니처, 예외객체, 타입, 설명]\nALV Grid 화면에서 사용자가 현재 커서를 두고 있거나 클릭한 특정 셀(Cell)의 행(Row) 인덱스와 필드명(Column)을 가져옵니다.\n\n[예제 코드, 주석]\nDATA: lv_row TYPE i,\n      lv_col TYPE lvc_fname.\n\nCALL METHOD go_alv_grid->get_current_cell\n  IMPORTING\n    e_row     = lv_row\n    e_fieldname = lv_col.\n\n[결과 화면, 설명, 주의 사항]\n더블클릭 이벤트(DOUBLE_CLICK)나 핫스팟 클릭 이벤트 처리 시, 사용자가 정확히 어느 데이터를 선택했는지 파악할 때 필수적으로 사용됩니다."
            },
            {
                id: 1710000000004,
                category: "Class",
                title: "CL_GUI_ALV_TREE => ADD_NODE",
                author: "SCOPE팀",
                date: "2026-03-16",
                content: "[시그니처, 예외객체, 타입, 설명]\nALV Tree 컨트롤에서 새로운 노드(계층 구조의 항목)를 추가하는 메소드입니다. 부모 노드와의 관계를 지정할 수 있습니다.\n\n[예제 코드, 주석]\nDATA: lv_node_key TYPE lvc_nkey.\n\nCALL METHOD go_alv_tree->add_node\n  EXPORTING\n    i_relat_node_key = p_parent_key  \" 부모 노드 키\n    i_relationship   = cl_gui_column_tree=>relat_last_child\n    i_node_text      = 'New Node'\n  IMPORTING\n    e_new_node_key   = lv_node_key.\n\n[결과 화면, 설명, 주의 사항]\n노드를 추가한 후에는 반드시 `frontend_update` 메소드를 호출해야 화면에 렌더링됩니다."
            },
            {
                id: 1710000000005,
                category: "Class",
                title: "CL_GUI_ALV_TREE => GET_SELECTED_ITEM",
                author: "SCOPE팀",
                date: "2026-03-16",
                content: "[시그니처, 예외객체, 타입, 설명]\n사용자가 ALV Tree에서 선택한 특정 아이템(노드 안의 특정 필드 값)의 정보를 가져옵니다.\n\n[예제 코드, 주석]\nDATA: lv_node_key TYPE lvc_nkey,\n      lv_item_name TYPE tv_ite_nam.\n\nCALL METHOD go_alv_tree->get_selected_item\n  IMPORTING\n    e_selected_node = lv_node_key\n    e_fieldname     = lv_item_name.\n\n[결과 화면, 설명, 주의 사항]\n단일 선택 모드일 때 유효하며, 선택된 노드의 키값을 이용해 트리 내부의 실제 데이터를 역추적할 때 사용합니다."
            },
            {
                id: 1710000000006,
                category: "Class",
                title: "CL_ABAP_BROWSER => SHOW_HTML",
                author: "SCOPE팀",
                date: "2026-03-16",
                content: "[시그니처, 예외객체, 타입, 설명]\nABAP 프로그램 내에서 팝업 다이얼로그나 특정 컨테이너 창을 띄워 HTML 문자열이나 웹페이지를 렌더링해 주는 유틸리티 클래스입니다.\n\n[예제 코드, 주석]\nDATA: lv_html TYPE string.\nlv_html = '<html><body><h1>Hello SAP!</h1></body></html>'.\n\ncl_abap_browser=>show_html(\n  EXPORTING\n    html_string = lv_html\n    title       = 'HTML Viewer'\n    size        = cl_abap_browser=>large ).\n\n[결과 화면, 설명, 주의 사항]\n커스텀 다이얼로그 화면을 만들지 않고도 빠르고 예쁘게 안내문이나 리포트 결과를 브라우저 형태로 띄워줄 수 있어 매우 편리합니다."
            }
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyPosts));
    }
}

function getPosts() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// 3. 게시글 목록 화면에 그리기
function renderList(filteredPosts = null) {
    const tbody = document.getElementById('post-list-body');
    // 넘어온 검색 결과가 있으면 그걸 쓰고, 없으면 전체 데이터
    const posts = filteredPosts || getPosts(); 
    
    tbody.innerHTML = ''; 

    // 배열 원본을 해치지 않기 위해 복사본([...posts])을 만들어 역순 정렬
    [...posts].reverse().forEach(post => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="text-align: center;">${post.category}</td>
            <td><a href="#" class="post-title" data-id="${post.id}">${post.title}</a></td>
            <td style="text-align: center;">${post.author}</td>
            <td style="text-align: center;">${post.date}</td>
        `;
        tbody.appendChild(tr);
    });
}

//  DOM 요소 선택 
const listView = document.getElementById('board-list-view');
const writeView = document.getElementById('board-write-view');
const detailView = document.getElementById('board-detail-view');

const btnGoWrite = document.getElementById('go-write-btn');
const btnCancelWrite = document.getElementById('cancel-write-btn');
const btnSave = document.getElementById('save-btn');
const btnEdit = document.getElementById('edit-btn');
const btnDelete = document.getElementById('delete-btn');

//  화면 전환 함수 
function showView(viewToShow, pushHistory = true) {
    listView.classList.add('hidden');
    writeView.classList.add('hidden');
    detailView.classList.add('hidden');
    
    viewToShow.classList.remove('hidden');

    if (pushHistory) {
        let viewId = 'list';
        if (viewToShow === writeView) viewId = 'write';
        else if (viewToShow === detailView) viewId = 'detail';
        history.pushState({ view: viewId }, '', ''); 
    }
}

window.addEventListener('popstate', (event) => {
    const state = event.state;
    if (state && state.view === 'write') showView(writeView, false); 
    else if (state && state.view === 'detail') showView(detailView, false);
    else showView(listView, false); 
});

//  상세 화면 보기 
document.getElementById('post-list-body').addEventListener('click', (e) => {
    if (e.target.classList.contains('post-title')) {
        e.preventDefault();
        const postId = parseInt(e.target.getAttribute('data-id'), 10);
        const posts = getPosts();
        const targetPost = posts.find(post => post.id === postId);
        
        if (targetPost) {
            document.getElementById('detail-title').innerText = targetPost.title;
            document.getElementById('detail-category').innerText = targetPost.category;
            document.getElementById('detail-author').innerText = `${targetPost.author} (${targetPost.date})`;
            document.getElementById('detail-content').innerText = targetPost.content;
            
            // 수정/삭제 버튼에 현재 게시글 ID를 심음
            btnEdit.setAttribute('data-id', targetPost.id);
            btnDelete.setAttribute('data-id', targetPost.id);
            
            showView(detailView);
        }
    }
});

document.getElementById('go-list-from-detail-btn').addEventListener('click', () => {
    showView(listView);
});

//   게시글 삭제 
btnDelete.addEventListener('click', (e) => {
    if (confirm('정말로 이 게시글을 삭제하시겠습니까?')) {
        const postId = parseInt(e.target.getAttribute('data-id'), 10);
        let posts = getPosts();
        
        // 해당 ID를 가진 게시글만 제외(filter)하고 다시 저장
        posts = posts.filter(post => post.id !== postId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        
        alert('삭제되었습니다.');
        renderList();
        showView(listView);
    }
});

// --- 게시글 수정 (작성 화면 재활용) ---
btnEdit.addEventListener('click', (e) => {
    const postId = parseInt(e.target.getAttribute('data-id'), 10);
    const posts = getPosts();
    const targetPost = posts.find(post => post.id === postId);
    
    if (targetPost) {
        // 기존 데이터를 입력폼에 세팅
        document.getElementById('write-category').value = targetPost.category;
        document.getElementById('write-title').value = targetPost.title;
        document.getElementById('write-author').value = targetPost.author;
        document.getElementById('write-content').value = targetPost.content;
        
        document.getElementById('write-view-title').innerText = '게시글 수정';
        
        // 저장 버튼이 "이건 새 글이 아니라 수정이구나" 하고 알 수 있게 ID를 달아줌
        btnSave.setAttribute('data-edit-id', targetPost.id);
        
        showView(writeView);
    }
});

// 글쓰기 (새 글 작성 모드 초기화) 
btnGoWrite.addEventListener('click', () => {
    document.getElementById('write-category').value = 'Class';
    document.getElementById('write-title').value = '';
    document.getElementById('write-author').value = 'SCOPE팀';
    document.getElementById('write-content').value = '[시그니처, 예외객체, 타입, 설명]\n\n\n[예제 코드, 주석]\n\n\n[결과 화면, 설명, 주의 사항]\n';
    
    document.getElementById('write-view-title').innerText = '게시글 작성';
    btnSave.removeAttribute('data-edit-id'); // 새 글이므로 수정 ID 제거
    
    showView(writeView); 
});

btnCancelWrite.addEventListener('click', () => {
    showView(listView); 
});

//  저장 버튼 (신규 작성 & 수정 통합) 
btnSave.addEventListener('click', () => {
    const category = document.getElementById('write-category').value;
    const title = document.getElementById('write-title').value;
    const author = document.getElementById('write-author').value;
    const content = document.getElementById('write-content').value;

    if (!title.trim()) {
        alert('제목을 입력해주세요!');
        return;
    }

    let posts = getPosts();
    const editId = btnSave.getAttribute('data-edit-id');

    if (editId) {
        // 수정 
        const postId = parseInt(editId, 10);
        const postIndex = posts.findIndex(p => p.id === postId);
        if (postIndex !== -1) {
            posts[postIndex].category = category;
            posts[postIndex].title = title;
            posts[postIndex].author = author;
            posts[postIndex].content = content;
        }
        alert('게시글이 수정되었습니다.');
    } else {
        // 신규 글 작성
        const today = new Date();
        const dateStr = today.toISOString().split('T')[0];
        
        const newPost = {
            id: Date.now(), 
            category: category,
            title: title,
            author: author,
            date: dateStr,
            content: content
        };
        posts.push(newPost);
        alert('게시글이 저장되었습니다.');
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    renderList();
    showView(listView);
});

// 앱 실행 초기화
initDummyData();
renderList();
history.replaceState({ view: 'list' }, '', '');

//  검색 기능 
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

searchBtn.addEventListener('click', () => {

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

searchBtn.addEventListener('click', () => {
    const keyword = searchInput.value.trim(); 
    const posts = getPosts();
    
    // 검색어가 비어있으면 전체 목록을 다시 보여줍니다.
    if (!keyword || keyword === '*') {
        renderList();
        return;
    }

    // 1. 입력한 * 기호를 정규표현식의 와일드카드인 .* 로 치환합니다.
    // (보안 및 오류 방지를 위해 다른 특수기호들은 순수 텍스트로 인식하게 처리)
    const escapedKeyword = keyword.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
    const regexPattern = escapedKeyword.replace(/\*/g, '.*');
    
    // 2. 검색 패턴을 생성합니다. ('i'는 대소문자를 구분하지 않겠다는 옵션입니다)
    const regex = new RegExp(regexPattern, 'i');

    // 3. 정규표현식의 test() 함수를 사용해 제목이나 작성자가 패턴에 일치하는지 검사합니다.
    const result = posts.filter(post => 
        regex.test(post.title) || regex.test(post.author)
    );
    
    renderList(result);
});

// 엔터키 입력 지원은 그대로 유지
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
});

// 엔터키를 쳤을 때도 검색 버튼을 누른 것과 똑같이 동작하게 만들기
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
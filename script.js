const addPhotoButton = document.getElementById('open-add-form');
const photoForm = document.getElementById('add-photo-form');
const gallery = document.getElementById('gallery');
const photos = []
const likeArray = new Map();

// Указатель на текущее фото для просмотра (нужен для likeBtn)
let currentPhotoToView = null;

// Получим саму кнопку лайка и счетчик лайков
const likeBtn = document.getElementById('popup-like');
const countLike = document.getElementById('popup-like-count');
addPhotoButton.addEventListener('click', function(event){
    document.getElementById('add-popup').style.display = 'flex';
});

photoForm.addEventListener('submit', function(event){
    event.preventDefault();
   
    // Проверим сразу: есть ли такая картинка в галерее
    let isGallery = false; // Флаг, показывающий есть ли уже такое фото в галлерее
    const images = document.getElementsByClassName('photo-thumb');

    for(let image of images) {
        if(document.getElementById('photo-url').value === image.src){
            isGallery = true;
        }
    }
    if (isGallery) {
        alert('Такая фотография уже есть!');
    } else {
        // Сохраним данные элементов карточки в переменных
        let photoUrl = document.getElementById('photo-url').value;
        let photoTitle = document.getElementById('photo-title').value;
        let photoLocation = document.getElementById('photo-location').value;
        let photoYear = document.getElementById('photo-year').value;
        let photoTags = (document.getElementById('photo-tags').value).split(','); // Теги с пробелами
        let photoDesc = document.getElementById('photo-description').value;

        let photoTagsWithoutSpace = []; 
        for(let i = 0; i < photoTags.length; i++) { // Создает готовый список тегов без пробелов
            photoTagsWithoutSpace.push(photoTags[i].trim())
        }

        // Добавим в массив данных наши значения
        photos.push({
            url : photoUrl,
            title : photoTitle,
            location : photoLocation,
            year : photoYear,
            tags : photoTagsWithoutSpace
        })

        console.log(photos[0].tags);
        const newCard = document.createElement('article');
        newCard.classList += 'photo-card';
        newCard.innerHTML += `
            <div class="card-photo">
                <img src="${document.getElementById('photo-url').value}" class="photo-thumb">
            </div>
            <div class="photo-info">
                <h3 class="title">${document.getElementById('photo-title').value}</h3>
                <div class="location">${document.getElementById('photo-location').value}</div>
                <div class="year">${document.getElementById('photo-year').value}</div>
            </div>
        `;
        gallery.append(newCard);

        // Сделать теги уникальными
        const inputTags = (document.getElementById('photo-tags').value).split(','); // Теги, полученные от пользователя. Помещены в список
        const tagsList = document.getElementById('tags-list'); // Уже имеющиеся теги в sidebar-е (список ul)

        // Удалим пробелы из тегов inputTags
        const inputTagsWithoutSpace = [];
        for(tag of inputTags) {
            inputTagsWithoutSpace.push(tag.trim());
        }
        // Проверим сразу: если inputTags пустой, то ничего не будем добавлять 
        if(inputTagsWithoutSpace.length != 0 && inputTagsWithoutSpace[0] != '') {
            // Получим теги из списка
            console.log(inputTagsWithoutSpace);
            const tagsListItems = document.getElementsByClassName('tag-item');

            // Если tagsListItems пустой - добавляем введенные теги без проверок
            if(!tagsListItems.length) {
                for(let inputTag of inputTagsWithoutSpace) {
                    tagsList.innerHTML += `
                        <li class="tag-item">${inputTag}</li>
                    `;
                }
            } else { // Если нет - добавляем только уникальные теги

                for(let inputTag of inputTags) { // inputTag - введеный тег пользователем
                    let isSidebar = false; // Показывает, есть ли тег в sidebar-е
                    for(let tagsListItem of tagsListItems) { // tagsListItem - уже имеющийся в sidebar-е тег
                        if(inputTag.trim() === (tagsListItem.textContent).trim()) { 
                            isSidebar = true;
                        }
                    }

                    // Если тег уникальный - добавляем в sidebar
                    if(!isSidebar) {
                        tagsList.innerHTML += `
                        <li class="tag-item">${inputTag}</li>
                    `;
                    }
                }
            }
        }
        // Добавление годов в список лет
        const yearsList = document.getElementById('year-filter');
        yearsList.innerHTML += `
            <option value="${document.getElementById('photo-year').value}">${document.getElementById('photo-year').value}</option>
        `;


        // Добавление функции просмотра к newCard
        newCard.addEventListener('click', function(event){
            // Получаем окно просмотра
            const viewPopup = document.getElementById('view-popup');

            // Получаем элементы окна
            const popupImg = document.getElementById('popup-image');
            const popupTitle = document.getElementById('popup-title');
            const popupLocation = document.getElementById('popup-location');
            const popupYear = document.getElementById('popup-year');
            const popupTags = document.getElementById('popup-tags');
            const popupDescription = document.getElementById('popup-description');
            
            // Присваиваем этим значениям значение из карточки
            popupImg.src = photoUrl;
            popupTitle.textContent = photoTitle;
            popupLocation.textContent = photoLocation;
            popupYear.textContent = photoYear;
            popupTags.textContent = photoTags;
            popupDescription.textContent = photoDesc;
            
            // Проверка: если в массиве есть количество лайков на фотографии - выводим их, если нет - 0
            if (likeArray.get(popupImg.src)) {
                countLike.textContent = likeArray.get(popupImg.src);
            } else {
                countLike.textContent = '0';
            }
            
            // Укажем на текущее фото для просмотра
            currentPhotoToView = popupImg.src;
            // Выводим на экран
            viewPopup.style.display = 'flex';
        });

        this.reset();
        document.getElementById('add-popup').style.display = 'none';
    }
});

// Добавим возможоность лайка
likeBtn.addEventListener('click', function(){
    // Увеличим на 1
    countLike.textContent = Number(countLike.textContent) + 1;
        
    // Сохраним значение в массиве
    likeArray.set(currentPhotoToView, countLike.textContent);
});

// Закрытие окна для добавления фото
const closePopup = document.getElementById('close-add');
closePopup.addEventListener('click', function(){
    document.getElementById('add-popup').style.display = 'none';
});

// Закрытие окна для просмотра
const closeView = document.getElementById('close-view');
closeView.addEventListener('click', function(){
    document.getElementById('view-popup').style.display = 'none';

});

// ФИЛЬТРАЦИЯ

// Фильтрация по году
const yearSearch = document.getElementById('year-filter');

yearSearch.addEventListener('change', function(event){
    const photoCards = document.querySelectorAll('.photo-card');
    const yearCards = document.querySelectorAll('.year');
    if(event.target.value === 'all') {
        // Показываем все картинки
        for(let photo of photoCards){
            photo.style.display = 'block';
        }
    } else {
        for(let i = 0; i < yearCards.length; i++) {
            if(Number(yearCards[i].textContent) != event.target.value){
                photoCards[i].style.display = 'none';
            } else {
                photoCards[i].style.display = 'block';
            }
        }
    }
    
});

// Фильтрация по названию
const searchTitle = document.getElementById('search-title');

searchTitle.addEventListener('blur', function(event){
    const allPhotos = document.getElementsByClassName('photo-card');
    const allTitles = document.getElementsByClassName('title');

    if(event.target.value === ''){
        for(let photo of allPhotos) {
            photo.style.display = 'block';
        }
    } else {

        let isFoungPhoto = false;
        for(let i = 0; i < allPhotos.length; i++) {
            if(allTitles[i].textContent != event.target.value) {
                allPhotos[i].style.display = 'none';
                isFoungPhoto = true;
            } else {
                allPhotos[i].style.display = 'block';
            }
        }

        if(!isFoungPhoto) {
            alert('Фото с таким названием не существует!');
        }
    }

    
});

// Фильтр по тегу

const tagsList = document.getElementById('tags-list'); // ul-список тегов
let isSearchTag = false; // Нажат ли тег

tagsList.addEventListener('click', function(event) {
    const allPhotos = document.getElementsByClassName('photo-card'); // Картинки

    if(event.target.tagName == 'LI') {
        if(isSearchTag === true) {
            for(let photo of allPhotos) {
                photo.style.display = 'block';
            }
            isSearchTag = false;
            event.target.classList = 'tag-item';
        } else{ 
            // Уберем у всех остальных тегов класс action
            for(tag of document.getElementsByClassName('tag-item')) {
                if(tag.classList.contains('active')) {
                    tag.classList = 'tag-item';
                }
            }
            event.target.classList = 'tag-item active';
            isSearchTag = true;
            for(let i = 0; i < allPhotos.length; i ++) {
                if(photos[i].tags.includes(event.target.textContent)) {
                    allPhotos[i].style.display = 'block';
                } else {
                    allPhotos[i].style.display = 'none';
                }
            }
        }
    }
});
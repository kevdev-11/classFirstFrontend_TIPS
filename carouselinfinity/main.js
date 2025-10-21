const scrollers = document.querySelectorAll(".scroller");

if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    addAnimation();
}

function addAnimation (){
    scrollers.forEach(scroller => {
        scroller.setAttribute('data-animated', true);

        const scrollInner = scroller.querySelector('.scroll-inner');
        const scrollContent = Array.from(scrollInner.children);

        console.log(scrollContent)

        const fluent = scrollContent.map((item) => {
            const duplicatedItems = item.cloneNode(true);
            duplicatedItems.setAttribute('aria-hidden', true);
            scrollInner.appendChild(duplicatedItems);
        });

        console.log(fluent)
    })
}
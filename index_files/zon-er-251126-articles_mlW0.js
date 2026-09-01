(function() {
    //render promo banners into articles
    const bannerRules = {
        'zeit-magazin': ['AT'],
        'campus': [''],
        'zett': [''],
        'arbeit': [''],
        'geld': [''],
        'kultur': [''],
        'digital': [''],
        'gesellschaft': [''],
        'politik': [''],
        'wirtschaft': [''],
        'sport': ['AT'],
        'wissen': [''],
        'gesundheit': [''],
        'familie':['AT'],
        'sinn': [''],
        'entdecken': ['']
    };

    let bannerInjection;

    if (
        window.Zeit.view.type &&
        window.Zeit.view.type === "article" &&
        window.location.href.indexOf("zeit.de/angebote") === -1 &&
        window.location.href.indexOf("zeit.de/campus/angebote") === -1 &&
        window.location.href.indexOf("zeit.de/zett/angebote") === -1 &&
        window.location.href.indexOf("zeit.de/arbeit/angebote") === -1 &&
        !document.querySelector(".article--visualarticle")
    ) {
        const executeIndividualArticleHacks = () => {

            //START mama article hack
            if ((window.location.href.indexOf("angriff-israel-hamas-kibbuz-reim-kinder") !== -1 || window.location.href.indexOf("attack-israel-hamas-kibbutz-reim-children-english") !== -1) && document.querySelector("#paywall")){
                function styleMamaArticle(){
                    let css = '.paragraph--faded:before{background-image: linear-gradient(0deg, rgba(169, 168, 132, 1) 0%, rgba(169, 168, 132, 0) 100%);}@media (prefers-color-scheme:light){html:not(.color-scheme-dark) article.article{--z-color-link:#252525;--z-color-20:#252525;--z-color-30:#252525;--z-color-35:#252525;--z-color-45:#252525;--z-color-45--rgb:37,37,37;--z-color-60--beyond:#252525;--z-color-60:#252525;--z-color-70:#252525;--z-color-80:#252525;--z-color-90:#252525;--z-color-100:#fff;--z-color-link:#252525;--z-color-primary:#252525;--z-border-primary:#252525}html.color-scheme-light article.article .akzE:before,html.color-scheme-light article.article .akzN:before{color:#252525}}html.color-scheme-light article.article{--z-color-link:#252525;--z-color-20:#252525;--z-color-30:#252525;--z-color-35:#252525;--z-color-45:#252525;--z-color-45--rgb:37,37,37;--z-color-60--beyond:#252525;--z-color-60:#252525;--z-color-70:#252525;--z-color-80:#252525;--z-color-90:#252525;--z-color-100:#fff;--z-color-link:#252525;--z-color-primary:#252525;--z-border-primary:#252525}body.fullwidth-page .page__content{background-color:#A9A884}picture.header-fullwidth__media-container{display:none}.header-fullwidth__header{background-color:#A9A884}.header-fullwidth__header .header-fullwidth__overlay{color:#252525;text-shadow:none}.header-fullwidth__header .headline__supertitle,.header-fullwidth--classic .header-fullwidth__header:after,.header-fullwidth__overlay .header-fullwidth__arrow{display:none}.header-fullwidth__overlay .headline__title{font-size:16rem;line-height:100%;letter-spacing:0;font-family:"ZeitTiemannSchmal",Georgia,Palatino,"Palatino Linotype",FreeSerif,serif;font-weight:400;color:#fff}.header-fullwidth__overlay .zplus-logo{color:#fff!important}.header-fullwidth__copyright{display:none}.comment-section{background-color:#fff}@media screen and (max-width:768px){.header-fullwidth__overlay .headline__title{font-size:6rem;line-height:280%;letter-spacing:-2px}}';
                    let styleTag = document.createElement('style');
                    styleTag.innerHTML = css;
            
                    document.querySelector('head').appendChild(styleTag);
                }
    
                styleMamaArticle();
            }
            //END mama article hack
    
            //START family headline hack
            if (window.location.href.indexOf("familienpolitik-ampelkoalition-kindergrundsicherung-kinderrechte-familienstartzeit") !== -1 && document.querySelector("#paywall")){
                const restyleHeadline =()=>{
                    let hackStyleTag = document.createElement('style');
                    hackStyleTag.innerHTML = '.article-header .article-heading__title {text-decoration: line-through;}';
            
                    document.querySelector('head').appendChild(hackStyleTag);
                }
    
                restyleHeadline();
            }
            //END family headline hack

            //START new wochenende column hack
            if (document.querySelector("#paywall")){
                const restyleHeader =(imgLink)=>{
                    let hackStyleTag = document.createElement('style');
                    hackStyleTag.innerHTML = '@font-face{font-family:ZeitTiemannSchmal;src:url(https://static.zeit.de/p/zeit.web/fonts/zeit-tiemann_schmal/ZeitTiemann-Schmal.woff2)}.header-fullwidth--split .header-fullwidth__container{background-color:var(--z-background-primary)!important}.zoner-mitxx-special .article__item{display:flex}.zoner-mitxx-special .article-heading{display:flex;flex-direction:column;text-align:center;margin:auto;height:80%;justify-content:flex-start;align-items:center;width:100%;max-width:100%;overflow:hidden}.zoner-mitxx-special .article-heading span:first-child{font-family:"ZeitTiemannSchmal",Georgia,Palatino,"Palatino Linotype",FreeSerif,serif;font-size:42px;font-weight:400;margin-bottom:var(--z-ds-space-s);flex:0 0 auto;color:var(--z-color-primary)}.zoner-mitxx-special .article-heading span:last-child{flex:1 1 calc(100% - (52px + var(--z-ds-space-s)));max-height:500px;height:calc(100% - (52px + var(--z-ds-space-s)));width:auto;display:flex;overflow:hidden;justify-content:center}.zoner-mitxx-special .article-heading img{height:100%;width:auto;display:block;filter:brightness(.5)}@media (prefers-color-scheme:dark){html:not(.color-scheme-light) .article-heading img{filter:invert(1) brightness(1.5)}}html.color-scheme-dark .article-heading img{filter:invert(1) brightness(1.5)}@media screen and (max-width:768px){.header-fullwidth--split .header-fullwidth__context{height:300px}.zoner-mitxx-special .article-heading{height:100%;margin-top:auto}.zoner-mitxx-special .article-heading span:first-child{font-size:32px}.zoner-mitxx-special .article-heading span:last-child{height:calc(80% - 24px)}}}';
            
                    document.querySelector('head').appendChild(hackStyleTag);
                    
                    const header = document.querySelector('.header-fullwidth__context'),
                    headerInner = header?.querySelector('.article-heading');
                    header.classList.add('zoner-mitxx-special');

                    headerInner.innerHTML = `<span>Mit</span><span><img src="${imgLink}/original__500x500" srcset="${imgLink}/original__500x500 1x, ${imgLink}/original__500x500__scale_2 2x"></span>`;
                }
    
                if (window.location.href.indexOf("47-jahre-alter-lebensstil-karriere") !== -1){
                    restyleHeader('https://img.zeit.de/2025/10/zwe-mitxx-47');
                } 
 
                if (window.location.href.indexOf("97-jahre-alter-lebensstil-bildung-sport-karriere") !== -1){
                    restyleHeader('https://img.zeit.de/2025/11/mit-97-jahren-bild-3');
                } 
            }
            
            //END wochenende hack
        }

        executeIndividualArticleHacks();

        var pageElements = document.querySelectorAll(".article-page");

        if (
            window.Zeit.isMobileApp ||
            pageElements[0].getAttribute("data-page-number") == "1"
        ) {
            if (
                document.querySelectorAll(".article-body .paragraph").length > 3
            ) {
                checkBlacklistAndRender(
                    "https://static.zeit.de/embed/global-blacklist"
                );
            }
        }
    }

    function checkBlacklistAndRender(blacklistUrl) {
        var httpRequest = new XMLHttpRequest();
        httpRequest.onreadystatechange = function() {
            if (this.readyState == 4 && this.status == 200) {
                var data = JSON.parse(httpRequest.responseText);
                var currentURL = window.location.href;
                var onBlacklist = data.urls.some(function(url) {
                    return currentURL.indexOf(url) !== -1;
                });

                if (!onBlacklist && !hasEmbedAlready()) {
                    const wjwConfig = "https://static.zeit.de/pembeds/json/was-jetzt-config";
                    async function getWJDWConfig(url) {
                        let response = await fetch(url);
                        let configData = await response.json();  
                        if (configData.hideWidget == 'nein') {
                            whichBanner(bannerRulesWJDW);
                        } else {
                            whichBanner(bannerRules);
                        }
                    }
                    getWJDWConfig(wjwConfig); 
                }
            }
        };
        httpRequest.open("GET", blacklistUrl);
        httpRequest.send();
    }

    function buildContainerWJDW(elem){
        if (elem) {
            var embedContainerSpeech = document.createElement("div"),
            embedContainerPush = document.createElement("div"),
            linkSpeech = "https://static.zeit.de/pembeds/was-jetzt-die-woche/wjw-sprachnachrichten-embed",
            linkPush = "https://static.zeit.de/pembeds/was-jetzt-die-woche/wjw-push-embed";
            embedContainerSpeech.style.clear = "both";
            embedContainerPush.style.clear = "both";

            elem.after(embedContainerSpeech);
            embedContainerSpeech.after(embedContainerPush);

            renderDoubleWJDW(embedContainerSpeech, linkSpeech);
            renderDoubleWJDW(embedContainerPush, linkPush);        
        }
    }    

    function renderDoubleWJDW(container, url){
        if (container) {
            async function getWJDWEmbed(url) {
                let response = await fetch(url);
                let embedHTML = await response.text();  

                if (embedHTML) {
                    container.innerHTML = embedHTML;

                    var scriptTag = container.querySelector('script'),
                    scriptContent = scriptTag.innerHTML;
                    scriptTag.remove();
    
                    var newTag = document.createElement('script');
                    newTag.innerHTML = scriptContent;
    
                    document.querySelector('body').appendChild(newTag);
                }
            }
            getWJDWEmbed(url); 
        }    
    } 
            
    function renderBanner(elem, url) {
        console.log('render banner');
        if (elem) {
            console.log(elem);
            var embedContainer = document.createElement("div");
            embedContainer.style.clear = "both";
            embedContainer.classList.add('zoner-injection-' + bannerInjection);

            elem.after(embedContainer);

            async function getEmbed(url) {
                let response = await fetch(url);
                let embedHTML = await response.text();  

                if (embedHTML) {
                    embedContainer.innerHTML = embedHTML;

                    let scriptTags = embedContainer.querySelectorAll('script');

                    scriptTags.forEach((scriptTag)=>{
                        const scriptContent = scriptTag.innerHTML,
                        scriptSrc = scriptTag.src,
                        scriptType = scriptTag.getAttribute('type');

                        scriptTag.remove();
        
                        var newTag = document.createElement('script');
                        newTag.innerHTML = scriptContent;
                        if (scriptSrc?.length > 0) {
                            newTag.src = scriptSrc;
                        }
                        newTag.setAttribute('type', scriptType ? scriptType : 'text/javascript');
                        console.log(newTag);
        
                        document.querySelector('body').appendChild(newTag);
                    })

                    let styles = embedContainer.querySelector('style');
                    if (styles){
                        document.querySelector('head').appendChild(styles);
                    }
                }
            }
            getEmbed(url); 
        }
    }

    function whichBanner(rules){
        //find the banner types for this section
        for (const [section, banners] of Object.entries(rules)) {
            if (section == window.Zeit.view.ressort && banners) {
                let banner;
                //use probability to set which banner will be shown in the case that two are selected for this section
                if (banners.length > 1) {
                    var diceThrow = Math.random();
                    if (diceThrow < 0.5){
                        banner = banners[0];  
                    } else {
                        banner = banners[1];  
                    }    
                } else {
                    banner = banners[0]; 
                }

                bannerInjection = banner;

                console.log('render ' + banner + ' banner into ' + section);
                
                //render the chosen banner
                switch (banner) {
                    case 'Z2X':
                        renderBanner(findGapForEmbed(), "https://static.zeit.de/embed/z2x25-ticket-einschuss"); 
                        break;
                    case 'WJDW':
                        buildContainerWJDW(findGapForEmbed());
                        break;
                    case 'AT':
                        renderBanner(findGapForEmbed(), "https://static.zeit.de/embed/ampeltelefon-einschuss");
                        break;  
                    case 'DUV':
                        if (!document.documentElement.dataset.isTruncatedByPaywall) {
                            renderBanner(findGapForEmbed(), "https://static.zeit.de/embed/duv-einschuss-250729");
                        }
                        break;
                }
            }
        }
    }

    //leaving the old embed classes in in case they are manually included somewhere
    function hasEmbedAlready() {
        if (
            document.querySelector(
                'iframe[src^="https://app.mycountrytalks.org/"]'
            ) ||
            document.querySelector(".ard-container") ||
            document.querySelector(".podfest-signup-wrapper") ||
            document.querySelector(".zoner-wjw-speech-wrapper") ||
            document.querySelector(".zoner-pland-survey") ||
            document.querySelector(".zoner-z2x24-einschuss-banner")  
        ) {
            return true;
        } else {
            return false;
        }
    }

    function findGapForEmbed() {
        var articleWrapper = document.querySelector(
            ".article-page[data-page-number='1']"
        );

        if (articleWrapper) {
            var articleElems = document.querySelectorAll(".article-page > *");
            var lengthCalc = 0;
            for (var i = 0, len = articleElems.length; i < len; i++) {
                if (articleElems[i].classList.contains("paragraph")) {
                    lengthCalc += articleElems[i].innerText.length;
            
                    if (
                        articleElems[i + 1] !== undefined &&
                        (articleElems[i + 1].classList.contains("paragraph") ||
                            articleElems[i + 1].classList.contains(
                                "article__subheading"
                            )) &&
                        lengthCalc > 1500
                    ) {
                        //if we place before the last para, it must be at least 200 characters long
                        if (
                            i === len - 2 &&
                            articleElems[len - 1].innerText.length >= 150
                        ) {
                            return articleElems[i];
                        } 
                        //if the paragraph is long enough and has a paragraph in front of it, it is viable
                        if (
                            articleElems[i].innerText.length >= 150 &&
                            articleElems[i - 1] !== undefined &&
                            articleElems[i - 1].classList.contains("paragraph")
                        ) {
                            //if the paragraph after is long enough or has a para after it, it is viable
                            if (
                                articleElems[i + 1] !== undefined &&
                                (articleElems[i + 1].innerText.length >= 150 ||
                                    (articleElems[i + 2] !== undefined &&
                                        articleElems[i + 2].classList.contains(
                                            "paragraph"
                                        )))
                            ) {
                                return articleElems[i];
                            } else {
                                console.log('2: banner cannot be placed after');
                                console.log(articleElems[i]);
                            }
                        } else {
                            console.log(articleElems[i].innerText.length);
                            console.log(articleElems[i - 1]);
                        }
                    }
                }
            }
        }
    }
    //END generic banner einschuss logic

    //START Hide comment button in article headers for apps
    const hideCommentButtonForApps = () => {
        const articleActionsContainer = document.querySelector('.article-actions');
        var isApp = function() {
            return document.body.dataset.isApp;
        };

        // hide comment button for apps with article menu
        if(isApp()) {
            let commentButton = articleActionsContainer.querySelector('a[title="Kommentare anzeigen"]');
            if (commentButton) {
                commentButton.style.display = 'none';
            }
        }else{
            return;
        }
    };

    hideCommentButtonForApps();
    //END hide comment button
})();
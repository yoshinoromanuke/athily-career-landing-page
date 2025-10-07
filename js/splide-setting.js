
/*===================================================================================================

.lineup .profile内のsplide設定

====================================================================================================*/
const compnaiesSplide = new Splide('.lineup .container .profile .splide',{
    label: 'スライダー', // HTMLで設定している場合は不要
    type   : 'loop',
    focus    : 'center', // スライドを中央に配置
    speed:2000,
    rewind: true, // type:slide のときのみtrueが効く
    rewindSpeed: 2000,
    rewindByDrag: true,
    // start  : 0,
    perPage: 2.5,
    perMove: 1,
    // fixedWidth : '20%', // fixWidthを指定すると、PerPage通りには表示されない 100 / fiexedWidth枚数表示される
    // fixedHeight: '400px',
    gap        : '2rem',
    // focus  : 'center',
    // paginationDirection: 'ttb',
    autoplay:true,
    pauseOnHover:true, //マウスオーバーしたときに自動再生を停止するかどうかを決定します。
    pauseOnFocus:true, //アクセシビリティの観点から、この値はtrueのままにしておくことをおすすめします。
    resetProgress:false, //自動再生が中断されたのち再開する際、それまでの経過時間を維持するか破棄するかを決定します。
    classes: {
        // 矢印関連のクラスを追加
        arrows: 'splide__arrows your-class-arrows',
        arrow : 'splide__arrow your-class-arrow',
        prev  : 'splide__arrow--prev your-class-prev',
        next  : 'splide__arrow--next your-class-next',

        // ページネーション関連のクラスを追加
        pagination: 'splide__pagination your-class-pagination', // container
        page      : 'splide__pagination__page your-class-page', // each button
    },
    breakpoints: {
        1280: {
            perPage: 2,
            gap        : '1rem',
        },
        1023: {
            perPage: 1.5,
            gap        : '0.5rem',
        },
        768: {
            perPage: 1,
        }
    }
}).mount();

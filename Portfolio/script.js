<script src="script.js"></script>

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
    AOS.init();
</script>
<script>
    $(document).ready(function() {
        $(function() {
            $(".nav-produits-burger").click(function() {
                $(".nav-produits-conteneur-onglets").toggleClass("active");
            });
        });
        $(function() {
            $(".nav-produits-onglet-produits.parent").click(function() {
                if ($(window).width() < 993) {
                    $(".nav-produits-div-sous-onglets").each(function() {
                        $(this).removeClass("active");
                    });
                    $(this).children(".nav-produits-div-sous-onglets").addClass("active");
                }
            });
        });
    });
</script>

<script>
    $(document).ready(function () {
        $('.counter').each(function () {
            const $this = $(this);
            const countTo = parseInt($this.attr('data-count'),
                10) || 0;

            $({
                countNum: 0
            }).animate(
                {
                    countNum: countTo
                },
                {
                    duration: 5000,
                    easing: 'linear',
                    step: function () {
                        $this.text(Math.floor(this.countNum));
                    },
                    complete: function () {
                        $this.text(this.countNum);
                    }
                }
            );
        });
    });
</script>
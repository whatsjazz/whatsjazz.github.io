/*
=================================
Digital Letter
Scroll Reveal
=================================
*/


// 等待页面加载完成

document.addEventListener(
    "DOMContentLoaded",
    function(){


        const reveals = document.querySelectorAll(".reveal");


        const observer = new IntersectionObserver(
            function(entries){


                entries.forEach(
                    function(entry){


                        if(entry.isIntersecting){


                            entry.target.classList.add(
                                "active"
                            );


                            observer.unobserve(
                                entry.target
                            );


                        }


                    }
                );


            },


            {
                threshold:0.15
            }


        );



        reveals.forEach(
            function(element){

                observer.observe(element);

            }
        );


    }
);


/*
=================================
Chapter Background Switch
=================================
*/


const chapters =
document.querySelectorAll(
    ".chapter"
);



const colors = {


    "chapter-01":
    "#FAFAF8",


    "chapter-02":
    "#F4F5F6",


    "chapter-03":
    "#E8EDF3",


    "chapter-04":
    "#3B4654",


    "chapter-05":
    "#F7F4EF",


    "ending":
    "#FBFAF8"


};



const bgObserver =
new IntersectionObserver(


    function(entries){


        entries.forEach(
            function(entry){


                if(entry.isIntersecting){


                    const className =
                    Array.from(
                        entry.target.classList
                    )
                    .find(
                        c =>
                        colors[c]
                    );


                    if(className){


                        document.body.style.backgroundColor =
                        colors[className];


                    }


                }


            }
        );


    },


    {

        threshold:0.4

    }


);



chapters.forEach(
    function(chapter){

        bgObserver.observe(chapter);

    }
);

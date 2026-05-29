
          const home = document.getElementById("home");
          const about = document.getElementById("about");
          const about1 = document.getElementById("toggleButton");
          const home1 = document.getElementById("toggleButton1");
          const container = document.getElementById("container");
          const fullhousecleaning = document.getElementById("fullhousecleaning");
          const fullhousecleaning1 = document.getElementById("toggleButton2");
          const pestcontrol = document.getElementById("pestcontrol");
          const pestcontrol1 = document.getElementById("toggleButton3");
          const contact = document.getElementById("contact");
          const contact1 = document.getElementById("toggleButton7");
          const Acrepair = document.getElementById("Acrepair");
          const Acrepair1 = document.getElementById("toggleButton4");
          const Matresscleaning = document.getElementById("Matresscleaning");
          const Matresscleaning1 = document.getElementById("toggleButton6");
          const Washroomcleaning = document.getElementById("Washroomcleaning");
          const Washroomcleaning1 = document.getElementById("toggleButton5");



          


          about1.addEventListener('click',function(){
            if (home.style.display != 'none'||container.style.display == 'none'){
              home.style.display = 'none';
              about.style.display = 'block';
            }
          });

          home1.addEventListener('click', function(){
            if (about.style.display != 'none'||container.style.display == 'none'){
              about.style.display = 'none';
              home.style.display = 'block';
            }
          })
          

          fullhousecleaning1.addEventListener('click',function(){
            if (container.style.display != 'none' || pestcontrol.style.display != 'none'|| contact.style.display != 'none' || Acrepair.style.display != 'none' || Washroomcleaning.style.display != 'none' || Matresscleaning.style.display != 'none'){
              container.style.display = 'none';
              pestcontrol.style.display = 'none';
              contact.style.display = 'none';
              Acrepair.style.display = 'none';
              Washroomcleaning.style.display = 'none';
              Matresscleaning.style.display = 'none';
              fullhousecleaning.style.display = 'block';
            }
          })

          pestcontrol1.addEventListener('click',function(){
            if (container.style.display != 'none'||fullhousecleaning.style.display != 'none'|| contact.style.display != 'none' || Acrepair.style.display != 'none' || Washroomcleaning.style.display != 'none' || Matresscleaning.style.display != 'none'){
              container.style.display = 'none';
              fullhousecleaning.style.display = 'none';
              contact.style.display = 'none';
              Acrepair.style.display = 'none';
              Washroomcleaning.style.display = 'none';
              Matresscleaning.style.display = 'none';
              pestcontrol.style.display = 'block';
            }
          })

          contact1.addEventListener('click', function(){
            if (container.style.display != "none"||fullhousecleaning.style.display != 'none'||pestcontrol.style.display != 'none'|| Acrepair.style.display != 'none' || Washroomcleaning.style.display != 'none' || Matresscleaning.style.display != 'none'){
              container.style.display = 'none';
              Acrepair.style.display = 'none';
              Washroomcleaning.style.display = 'none';
              Matresscleaning.style.display = 'none';
              pestcontrol.style.display = 'none';
              fullhousecleaning.style.display = 'none';
              contact.style.display='block';
            }
          })

          Acrepair1.addEventListener('click', function(){
            if (container.style.display != "none"||fullhousecleaning.style.display != 'none'||pestcontrol.style.display != 'none'|| contact.style.display != 'none' || Washroomcleaning.style.display != 'none' || Matresscleaning.style.display != 'none'){
              container.style.display = 'none';
              Acrepair.style.display = 'block';
              Washroomcleaning.style.display = 'none';
              Matresscleaning.style.display = 'none';
              pestcontrol.style.display = 'none';
              fullhousecleaning.style.display = 'none';
              contact.style.display='none';
            }
          })

          Washroomcleaning1.addEventListener('click', function(){
            if (container.style.display != "none"||fullhousecleaning.style.display != 'none'||pestcontrol.style.display != 'none'|| contact.style.display != 'none' || Acrepair.style.display != 'none' || Matresscleaning.style.display != 'none'){
              container.style.display = 'none';
              Acrepair.style.display = 'none';
              Washroomcleaning.style.display = 'block';
              Matresscleaning.style.display = 'none';
              pestcontrol.style.display = 'none';
              fullhousecleaning.style.display = 'none';
              contact.style.display='none';
            }
          })

          Matresscleaning1.addEventListener('click', function(){
            if (container.style.display != "none"||fullhousecleaning.style.display != 'none'||pestcontrol.style.display != 'none'|| contact.style.display != 'none' || Washroomcleaning.style.display != 'none' || Acrepair.style.display != 'none'){
              container.style.display = 'none';
              Acrepair.style.display = 'none';
              Washroomcleaning.style.display = 'none';
              Matresscleaning.style.display = 'block';
              pestcontrol.style.display = 'none';
              fullhousecleaning.style.display = 'none';
              contact.style.display='none';
            }
          })
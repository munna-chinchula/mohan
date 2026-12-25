function resizeWorks(){const width=document.documentElement.clientWidth;document.querySelectorAll('.section-works').forEach(section=>section.style.setProperty('--works-scale',width/(width<=600?390:width<=1100?1024:1440)));}
resizeWorks();window.addEventListener('resize',resizeWorks);

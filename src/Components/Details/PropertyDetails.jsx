import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../Footer';
import Navbar from '../Navbar';
import { motion } from 'motion/react';

const PropertyDetails = () => {
  return (
    <div>
        <Navbar/>
    <motion.div 
    initial={{opacity: 0, x:-200}}
      transition={{duration: 1}}
      whileInView={{opacity:1, x:0}}
      viewport={{twice: true}}
    className="max-w-6xl mx-auto p-8">                                           
      {/* Title and Price */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-gray-900">Modern Luxury Villa</h1>
        <p className="text-gray-500 text-lg">Beverly Hills, Los Angeles</p>
        <p className="text-blue-600 text-2xl font-bold mt-2">$2,850,000</p>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <img src={"https://luxury-houses.net/wp-content/uploads/2019/12/12255-Sky-Lane-Los-Angeles-22-1024x574.jpg"} alt="img1" className="w-full h-56 object-cover rounded-xl" />
        <img src={"https://images.squarespace-cdn.com/content/v1/5b19a61fec4eb724161b9188/1631748440424-YW4A7EAYDZPMS7RT7K8E/IM105905.jpg"} alt="img2" className="w-full h-56 object-cover rounded-xl" />
        <img src={"https://luxury-houses.net/wp-content/uploads/2019/12/12255-Sky-Lane-Los-Angeles-17.jpg"} alt="img3" className="w-full h-56 object-cover rounded-xl" />
        <img src={"https://luxury-houses.net/wp-content/uploads/2019/12/12255-Sky-Lane-Los-Angeles-3.jpg"} alt="img4" className="w-full h-56 object-cover rounded-xl" />
        <img src={"https://i.ytimg.com/vi/ZsNtxzP5oz4/maxresdefault.jpg"} alt="img5" className="w-full h-56 object-cover rounded-xl" />
        <img src={"data:image/webp;base64,UklGRoYhAABXRUJQVlA4IHohAAAQqQCdASqaAeoAPp1EnUulo6+nphH78fATiWVuSQ70HdExUq2sbgAWM7LHiWgD3Lnp2NvTVuNvMz+vnrIedvv3O9R/uBbnPnPYvrIcV/z/gz2Uf83wD+LEyHel7J/xPQm9wvvno8zgPwZldoC+UP4KNRkvS66h/sGdTeYdYnXIIf9kTGSuZHUa8C6SsZz4MNZecokbFkWkT0NTKhGWqya3znmAwTjN5Z46pO/yNOsSarvpnzpo+4Ig8LQ2aEYXgDgFrg37s6s8DaHFe411oSB3QllrhaGzFayBsQqEz8nY0Ko+CS15RY1Up5+Flt+73WHiMam/1/XvmHG/ZvqTqOCLSCK4dx6Q3vwIsN+uHIVFVevpdBT5zVkiZxFRZKIhXHgtYLKxtfXswRw+fU5h9CB6tbFnqnc0KnTx1/XZz9Tzkt+jSZYqXzEefKGOqXn4xyBdT+qIyyZ8AGJiPmDNlc6UH/xoFbOLHTwJGSLPk4z7QftycfbGFL6FxUz3/MSRgLy+EAcAUXMK+Ep2ibmZL9vllCgvpelqWkQO58lWnfpmjfCylHeMdS85wulvTdWFsWJgnbE4ooNcdji5zNVhgqZVZqFyEdK9XOQsF28HiaYWwtuaepX7Ut6Bq3+m4dhl9K6YOizm1q5iYjvHaNjwh3t5ONPQHXaGaKD2R9KWmASyUeScYDWdJ1YKn4NbeDG731T7+B49JXLo2ltXfG5vlY/RsGU9S7K0mymqI+9hjKmNFJN/2BQbclAPYvM+YjWK2WoJfIXa2q49DGRoEydc9Y5D0TdqYjnUhOE+KkUmQ7qbyCjfZmn5A1qEPSz72nN8lKwLf70rD3cX1fNqSx5SynNiSCS4EPkroy4eona7rKzvn7C+g+j59lGme7Wxgitp27SZHwZHuGG5kcdygwBn/XYppui0f0WOb9NUfV0NFB/NRHf/XqGEwKsmfgr/44IQ6SX1rf628GBpcgt6o2QJXvmQlxYXDkeO+UpIymZ6ryv3vxet2fQCZuFpvme4OQLV46fraAlIrqCteyhTBT5lCthQt2xGVeI5YthvYmmnHk9/2s2de+FSzkOV8H/nE1kS+FROdhpzipPjVZAQbotwsT9rg37PLlsTmneMkULD11DRp0LUGdSewv2avMySWqSL04r9idjEvPrQC24xhuMD9jx3vQzV6GnS3P53Sdsu2LlTRL2iqdxabTQZJ7BuGwvWx6DG1hhxBZVb6shznXNtDzzJSWULrxilXCBLtY5q/UavxwV2MN52WLgDfSczlcKwjcTQKv2yq5S/T3ExDSXvnf5rf5BUZJorV2SMhqSTc7zKpex7NGJBNg8g36sQ59EPM00ALFT1/mgD95ssTU3tWjBGsDkZRcDV1aCI6wD1Y6n29rCUOnbDy4C1oh4/2+ah5dYsYZMyq9JmSTPSzRvHdQ4VxDrVVyO6K4TujyY684K4dZWIDu1ncUo8fmbr8XV8ck1OUDRUZ1rdOui/5V3d86wjlUkQOimYYSHhliSOeA2QC509NBFb0t9ZZHKd8hKluP6ksXvvJFbTaN+hpOHm+f61940bjSnsOz8dnSnRObvQIq+AVpcuN+/V7vsC0iNQTFYyxCdw67duK7Q2pt090shbjTbe946QIDkBendCjK7urq9SIM3xKx/9cXF/a9sP+X4zI6a78tWbFP4m6WUAsZOvjqFK5m6xr9TFwQ5FS0WEBO4j6kxb5UZ3gXqLh4v1gyEufx29+sw14tCKLy6gqX5wP2vbIyCy1KaaTVj7BwJC8Ss+YDjoNeI9/aLZddWXsTdHtK+D6jhVZbcr5+Yd0SjIAAD+8P55M6rZbcOPx2cpqWH8Lgw72JEQCP0/FRGk86s9mUTup0+P6/hQy/1JmpsjUXqHQvZjpllkVttEJjYBfxbL6RADbpcqFcCbl4C43kGf28+QrXaI4GMqOVxt7170R8DpKQ2Ut7ukzEQozto1YNbXrvwcblyy4RSzSaq8PIvzWgs7YmUlG8TmLtAVFHEn8uginU0wpSllQ9dKQBenTKx9gHa7RLHCNDQ0CvQw+TAnSuKYHS+ojU0NNiN4sa9I0MCwe6jw3aKtoAtCZ8GHoT0yZcX0Ryl6Ukbfu5mjq8MZdntm4Ggjo5qmOAQSaTWNGl31CiwcBXF7ZqcoLi+Y7CHJA55ybKh5aVGCsrIye7pYNw/RbrDWKkg8E4Qu4nL1GB8TaPglLTZ+/7xbZLQErXu8hUYqag7x6HhP4KGrMduWha1F0TSlwim5UWIrK3t7hu6jUwtb41iKWXJ35uVifqzYqign7rmyBAJ7P5F7varUoi8k0f8E4m4x5Mki5Dy98e3696Wc+qA6xg6Oo/LYBKqSkgsI9I7NPyUiCP3GRPQoPDzHb2/Ya5H9eauGB9hu/SUnNaX5s1uTzESeuj6e4rObr/VGVJw0pE/rcTNmPNp/v1YEeUKpmQ298u4GkYYNW49xzCK0GBmlWmCyovls0x1uqv2Yp9zB8Bhlkxeb3prsJXkIRGDLjf5DbpCVnxgKR2YplpDAVmr13ex50T75nXv27+wxv2aAo3KdljCFZCW6LlSqfpaORENAj076uJ6z0M5UWuWcxds0HW2zQjTtB7eVL0Yr6a0bNEON7DpBCzmD9bRh/3YvXSgGxTJ9fy4cR7pcBHU54ocu5V44nulL6mC5F8YI721aSdGYUB02skSrrWOeZs0sqheJRd8SyJ+TEbSBzm8XmpjNnFp2UlbfsmLAOKqv2wW/QKhZ+XFrUybA4vLP4Fy4TVFTLEWaWRO27D7/t/Hx4HxC2ws3K8U3UX2ZrVlUIAJUGOFcu+ZgbcWiDHxKgQx08n/ehyhFhLqyTHBK6TrUjsY9vl65T1b72FYv52/eb4lJKAG5i8YhAdgybN51jYpfCqTL68xH63zHBgPWNHEqh58uE2wMgn0ZTIuUImj7DMyWMvSDL9484yk4lhIwdPbOr26e0Ch4k7DAodT38kLhQcdr0MkClefobgUG/bPVEDFnTvDbB5SQ70woBgpQIIdZVnBV8EFA88CRGgT+2Vh9nGU75QJIyTgX6XMQjPoBqAw6HQo5n3SMOs3EjvFkOwzW0U/tyhWiQBc/9zsQLlO5aAvscV7ruk1DQOIkaVU6hDxFoHZdyKkYB3Sj8WGkYNGvVRAkIAX9lRpaoqPyGtt96wRENzLtXyD3DaaQZRsYxxsFtC5MAikMBWPfHtYxwcpR5Obfh8uAIXrYnp8fJ3MtuRJZ5Y/dmO5N0YJSR+eWbE8SQ1Zl6Tb2RqLW5xK0jxWR4DJR6S0z+bwFjS8iWRVRKwICxXXFlQlRyX7BUbsevocGSJ0BnXdorb//j7JSEpXgOSNk+eVZZypsSn/7UXeOmD+TubI4/8E0bvxgksBNXu6C3Q3WqM3RGLj/7SAoHf7xEaCl1G3/SUio37gKggP/KBj4O+WgaSDXeaLVmqQvyJ8zbOqtx0YVVjmk6Q1NEFSH4HXGBHfwe1PY1s25UfzLN1YFB3vX3qN0ZwDpwitP3Sx4ZPTXEmeZZZzU0s1r5fcdXr+4ymGf4SRmpTpAIu67ZsoS9BY/OCDoipcRKQMbLFW93SdWB/gM1UuMJV7Q3TOJOqTuC14xwDG3O3vo14vZftXbapo7L0EqviXxkuyYagymAnoKfd305lGLX4VQf866VDNlTmrFcozc/EbHoeU0tMZJDmTYF4yAuJAKPquuI3LFxB+3MaUSGOOwqLWlyp0SaUJdHN34KD/aoUNFriprJUUqyjmWwRf3UR76XWKzvZDWMVX2znx0/xjnBnzaFUmF4SxfptKgl0SbOmtmS9TZcZCUyGv4qBx+nTWvHdwfMEeQ03EIgXsiIhSXoDaiiClfBR/oAxq0ouWLa3pMrhBJN3KyltWkeC6yE7Z46zP3ih0MefSSKbFYGu+8V0HdlScPR/79vMrWncZFupMq1fADAGze05FDuRLpFhENbVZ8rbAIAtrtl03On534V3f/SUYQ/t3vrAyoR/TGmlSoAmG0LpLNF88OBLm2sszaglMfiEYsmKqon54MYkyfFZQXYA8zZxL9+j51wsC6+KvS1E/C6b7AI/sGBgNHZauMIs7VG6jXUeKSq5sCjWDAvhxKUJXbOrkMKe14Vn8CErQkn3XPUjBh3BahsCoPCIATbr3z9wBpoP2x0CfMrPbqvTfapDb46T/WRFADEHwm3u8LsE4KHDKsnHE8X4UfhW7p7FJK03zL5yDWJHnwUD9QCQW7fwd3NRhAGymXY0Oq9hcQIAYUxwgm3po9xI9eqBN/lle2yxrGAhVyFXMss1IziD2h47tX3hxtpq3RuLMyXEQaaNNNKid1tnWGbKlfkKtk+gBRfgoAWaRCKc8v6E5HZZQo7tvlVrYT6V5KdgTsp2sRYQBaa3n368N+7gBU26gD4HT7DRyHW3cwJWyG2FG5HvSJcif4RJJhIl3s2JZ7DEcE7JGrggkWUaMKoV7wSAhtWnElqI/ZsdVeV2zxFBaBqZdQfuQ7mxVPdBR4RxHDXSnuSZwUD4mse9i+jtCpc0fj3ZMiReOcEnzipG58z8BA52QqR2/zJPF2arxeSoCdA+wY3LyYSf07ndxVcNQZTbZNWds+fWZ4g4BcJPgSo9kz2Gsg5ZiVuGKfxT/xNKFUJIsBnFP9r47K/VZkY3V7hP4+VFOyyS6enEhEUxkIF0ydC7v1WYDbWlNk1y4JL1JE6fAbbI63Rqsj7VgIlQd1DGyicllAZTQ3T7aavwGCUVBPFv/2+icajdFDpslhNEB/NSGmac/pJRoZm2J7nAnESwTsDxhEJ0lYQ3M+GIvY4JA48WOZeWGVNIRHRIZWvqCqnIQDvJjTwwqehVS6xNm7aAvujDZIKlBpVkmGhac/wboIpuuRl5uUOeb4dj5SoMxm3slnU9fHImOUMXCpk3qCLKeh1SIyWDpXAcqohsaaAwGgJ+HqKNAJCzSgtAeFb5IgZGdWk1ObKzIPxR/OOD7mn4zVqM3MUp0vdzNX0qpgv3ypV2/qeZL68R6W6dPlkXmEm1uGnIw/UQu/5pz3TG+ytMvoW9seNbrtD2G17bneo4gSHRO0FCqLNgEEg9n5ettEQ5TEDQpJQeVEWC285HXmkkZz5PEr8Md9qssUsOf/3zJuvhNsZTKStS9+Oz3pkzdBVaohKh3Xp9MXwPXiQ8oOG5fdLpfil+5MIugZ+HxpZX6Ce0HIQ73r7UXh9VfZm21QiZ0Sp0S0wGqXpNcRIDI+B9t04jewEBJm0v/O8ibHMgt9qkb93KIwVELantoN0K77D2Y1JvzXgUapxYO+H56S9sCWLXB8gTRr1dsbZ7tcwVQedGUiW1KpjlxR6ddR+J5ms36vbhdSAEbXWW/UbvxuHNK5g5Alleb+tVFAxmLHnvvB03XY7NpnYfzdWhnDPlPZCZU+tl+yxtoiOtigKIo2xm6q9r2D432vv4QEWtxet5t9aHKRWpWI3IJt2tv463HjMAzQUAxs5uhEVhKGXbU20bPoxPmQ/Dg7mCRbpUNigcL1atCcz2/ZDxmScClFrHzU4zeNLfrYcPJMnvgW5ljZZpGxBKwFEv0oQNYAd3biRXfPN1BF0Axskm2sx20uzqy8nN+eDpUCOLBmqvMkZBlxkblfazEFW0l+0tgfFkQd7th8IQjdMl5h5XHz1dLo5hgWJuGnLbxte+AX6lVC1CJnryi73m3TU2lmXV4TO8DdtTnh5BkZiafk5oBVMg1vX6C47G1gGCn5kzfmFdKv1/EHFgy5XPEPhCpqgDrD1wJF2y8Ctc9vYyVH6cw1W7OpfC1fFZnBOJFpiaXw1LRssq8jLgxaO5oR5JL1mSfdltAOEu2YGRyhas+02v7vgEuAYbD8CVScLUFUedDrxgvuFDGXO4Cj3ONLWYzbgFkVpi/dCGGUhuK4SIX4p1VCmpX17z7Tl2LEB/cCd1gtPRhh3tZs8FRIwkdAKUJxEv5sLxEO1FTaegdlWELPBkhTe5/9KEfiwYns3RhRUqdjwUHnkOzwwwWvWRNx/P5IcuU9bfQt5+Nkf5TYTEIlkLV0EkHwsNQbGxMyRFR0nm1mZ8+FKFVi5daz4wSEREjkOOxESsXuBqXc2/PsJ47vPgcdr2qOv8O8Na7qk/sqT5fV5yGWroIBNZcD5oNuRUm2LZwZbNC9rNpSb1cdeqWnXpqJ8WNxaPdE3VKgGUjWykTJFGfpVQBgKJ518DEohMIalnstE4lSjK6W7EozRY2mQhG8m75kk5j1bI1yeSZ08lqxw6Fa26W66mtV2jxmVjRmQBlxBqUY4cySGl4UoDZ7EwPL8I1r+8DiS6o+w2u2GnIKKrK1sS1Cqu5XRd6a9O2w0JO+ZyLoZ/OVOINtQJe8+dJj2dJ+AG3dWW6z3Rxhk+VeqA9A5NxY4FMqg6xEBr/SkYvfd4QARq3eW3JMQfJDpQ+5B7Gs2pNDPwp80eOA5UYQkSVXVbnWW05JQd5kCQjYwxqobIT6rFf+sK9wOutIeTAVOQ8YhXndK+uiEqW5rQ+igUQay86ygrA6WxKHZE885J4OIjLG3JncM8jatRvrN2pjI5ZkwlrEs1MF9M4RT32K1j+SMhTWqoGl1uhTGXeHQ7e5OKlu4Fh9H5QCRaUuncKe5i2RTAa+qpxm4YSXefSZaNGEYN9yx4b9s2ywzkfFbuVlGy+dZ4sHEnIRu3Rdj3OMB22YTZN3m6XLLFls7w1gZUH6nEtvp2i0qYXsuXfx1dR4/xv8NXK8h1cl6sKP8lHcMTW2jZ+VUrzhFG6Q/u7D85Ahvwp0KtECDqD5cl3hje+pTnbHwsK8YdkByQ61kILSHN5GY1qbQ93cSMn5hnIQUJ0BcVy7ZxVtvv/Uhk4UYoFZwFAEkco27rraO0Jg83Flnt8991WAVayKHGIZ5UOXg+sZPm4kT0k3Tde2v810/EJ1RW6eGYBf6TMhr1L80y2b9PGI0REc0XaUoTJqQqhTSjqv6QL4a+7C7ckf8gpESEyi3g3ml17wl2A7oeQ4YFZO6zMxpN4g0vgSzyrEkxHIxrkfF7cHyYOR5gitG0YkZd0WZg+vvZJB1E3eb7LYhsYEUmFQE6jJzs6nWBpUEpfjvVVysewhRyJ3b2Akn0QFuXsMUAZxDanlmSc3ielMnU/QVfXALiZxZf5piTU/OKgzpeBPULbBIXpYwqhvDABXgWFUAG1eRPHqxJoLi2ZpaYQvv/Iw7TiqmhYk3XLS4d9tx+F7neDajA+A0rcQE0ds73T69o5nR2YiHWgbghzlj2n9AX8ECiVLiDuAD6vCtx3mmc6mi1RYFJWG87PPEhHsLNJ6NhoktmkJ2HivVpTRxdxsebK8ZaXdAhfZETOL44SiHAz2tUNIM+Yn5BumW9wlcVorN6xqKUHyMSeDBYtSYDTCb2KZx4wwgBPuaP27tT1RLUNzkpfxbGCLnOywrh6sAJF9XCVO4zEjJNDBwW4dLu4MknF/h6dl3KHOIyePlz2fCKkheVWmh6X5nTdfpAHMFeTFyj2nDLdwYQ/BWOrx4KXbga6sQbjZsqYvM2GYeuvFmnAlHf6wfBVswaLIzZjlS9qGG7TYUhtDpdPqty+pFtfJpj7LJlQuXz4pk2RHBJwA/Xbl7X83NlMmcj7OrorvvbhYS55wKTwq3TgTyhimFN0EyO8n9wtZ1ZAe8AmMoH6vij1Rykm+kQtnk86MFQH0Ap6eGhDyyrifD2+R/EEj5KHcfcI078C7LLEYIF8RKyteHBrOWwFSOY6OLEvuwGsaEELGyDlDtdb+ncZm3lmNUe3s8W6ZDzGrvK1XSJYTht1+MS7v8ciIctTokrt9law6PSdL3WxBRtoZ3DjuUn4viDn6al0B3PA39ryC9mgkLLM8CY0AUH1cMJocM0hn7E5j7mr10dhUirqmdh/4MGVu/xMQPPbRVUqH6ob1g4+xiSzC31bg023DMS40pdHMxZUymGnWUxdaonjxBfyWJ7pDIyyo6EqqmzgaH4881MEr8MCkZnKqiYj5IYSkPXjuNeb62MhV8MPftdrvYJ7MvxiNYR/6Mf2z4Wu38ZP7QDq5dOs/icLfeJ/1UcrmgynfdXTkW9BbdsR5s90hc4O26KKGjOs30EGUAK8tUnKKHcipQ99tnJs9xafKZF7r2p6B6z5TiE05Db1w/cjG7FkeNgjCzcJhbodVbOzfZbNushkNCz5w9C4gDUBqR7lxSo86ylg4aorjyGL+MWpjOtkuPlS14+YC1YwV8qXJpM/d9/Sj3SNNRTFX498H1jiVtQCl8PG276brtyVdkDPpfSQ+vXlMpamBMumRLTLpAh3wWbxT3OUxwCdghVZAFPZoKs1j/ibTkRwn0/y2Bwf3cMsZLzT9wS6ZfOWCjSbvEJfowYXvTPASCAjGFw2wj/47bHpiOxIjbWbA0kXpauOcd/RLi4DgDnfBfzn2VjGqOu6iBn6JPcf3bKPu9P1gRfAHIa5FmcLTFNci7uxB2NtB71pgmICJKcGUgw7Tqt75O0SscsfIYEAs8Y1vk76FZ31kz+nxrb/fD2oXbORlZ4BfWJ1cy3lJVksLLmiEPCcm5EqqHl4CrgfLGoC8P2Dt25RKV/ofHcKmX9HXkxuko6mzt6EhtGoPobrsC5wXfEHYocbc52ftAHPoLWRtyNo1FvmgWUhaEhB3sLgXlnGPxANiym4pf0XZ4X6L+/dR+GYo5AyYb/91Yi4ERJrZrbes5w1tj35k17J4OaRGG6EylArGNDEKCvCUcZXRNess3o0xS7dD2WK+lxuBYqerRbc1l9JhNyxEg81qTM1sfaEyCW5fBpNgxWsZSJIEFmV5rlQhAwrKurT8AKCwloPk4F2p7jdY6urKHNWSQmTITLHqWISuD4f9krmpzpxYdT39TcoeFQch27vCQFb2Ny4KkVgZpQRFaj6bTq0m8H5/GU/l/9o+J1yMMHJOijjKZ+mLOS/MbKDsRrQYMYtu/oi8weljQ+QpOv9qfPAH+iCY/ocdPwWjziyN3nikErb7nLT2YsSVTnBdFNRuOeOs++VUY4CZbPtlcguJ29TAwJvCCQzcWe8DC+DOlmzp5sgtq6ENXceeOPaeSWaYZzrEojytcGDpNyU1pwnyj+SdJrYqyWlLlAwyUuLxvFmRd1JowGcZIkq4dlE7tFIO309O1BTt7awB300DmRPjZOUFKLKE08+HsFlVs/pkD4KJObzL9DzGEpQUAQjW0e7MINQADAL5EjHbS/h3yqNrpkFpVsYOSiVePXMvz/GnU8DqotiJBX0X8QRI8R3wRvYLuz8nL9yw/n2L7MjijNhv/hn2vQPAddTDHclJhnV696n3Vx84NnEa7Zw+vb8Dft1dBpW6RjUo2tGNBAWi56DpGoAeIPTHgYWserF3T1fb/8p2+1jBVjmDCDLz5YTHWHlq4Pur7vxLdsHtEVkuF1llCf5+Cigyu07Ylwm631cWAUF3aNO3SqNmz/kvsuJSH2aExaloUyzgLk0C/xl+YFrTvoAbBUqDL79Pn/iNl4SdW03VHbA14T3YaKABZwkBCNAHFMRchCaUvvOc6wjI4lUEW7IzmC1znewm355443WMsB8NA8w6xbP0cZnmsIY2OlAfwnNN0vXWaG4KOaRmu3fL3DgK3+f2ZFWCaEY3ktLJGerVeouEzcR54G2IVz4GMd/ehcF4Yot3pp2Kg1Z8YHUjIgvWO2sVVjbRiq1pEL+ZQsfIkBhAJk0JUPxUP+r7FUEX1d6By1h5HXxhXneFgcmGIyJhiDx/63hnE+dH+JvpwSUb67v37nlQpX2qUMy6Q1cjoPTXtS1szdQ7ijbTjeeK2+EyuvqN9gp5C907KH0ful3UbwKIdf8R2DElVK4LwLaCBwgni7s721ZZchidNTRXStQvvJRDFHxXWn6m2KtPlv282ykD1Dl8rA0C7W9e+QsjiPpI5dkv6rUM4E8WALGSiRMYzaYmj8lpCZmXElox3s9LtHwgLiH5i6QuKXtfjAkXl2qI1rrJ88BGrCbWXYfvDd/uv/cFYTlf39D5xo61vG/H8eI4mYI4dmTL/S8SFCWiJbyYMA0Vxgv9IsqHmejzALkCP+m/NVvRN1Tst1Rcw9y3pOQHOtkAT+CpNGR40C/nu1YlT7IOSeExi0OteJm12D+F+9YIBNqM+FWgz+1IW9gx6zSDqGqjfnSy8FNCxs1Bu0+lninvtPvZdUreeNDjXkV1h0eY7oTF/Wgn0Pd03fj6z7ooS7XssKW52bDQaLFptMe0VAh0OnryF2IkoaTxH5Df5VnghUuukqyDJswJ3NZdtc2TfCKvrD4ojcgqfYjkJUBA/EOdUSlmzt0IhoUzyKqcYSUOcFT1gwEJnrF1slhFotCGFH3DHAyfTWfPG99NdadLNtHere0E6JxC9PDgNlSXdB0KGl4PU1vrBDHNBytAg90+JwxL4YLCnC/8maBKbjpn/Sj+04vh+v3mrkRLigbb2m68nH1Pa5AOHZrV3ekcoG8/8fKGjeSbPCLwG2PxlRal5CtrvcSEllFVAfCPaq/9iTOkWQViljcl0Ffa6SERuIrI/9lLXpieOJ+1TcEHaCROf9yavfnoKTBkMhWNPVE1EwWwIMs1UjgKkVI2tEEp2Sd/1RLMtnYUN3fquYQ6iq5yGmppdYPWawaO7jfCsmUDua35SKt86Ry2Es5aJBnVxJdbZUsYbl84mlMB7p81rBxhGXA7nA5iBg0UCh1AUsl2lg/UIuOEiLhYPwo276PuiCMBnoQoC2urRrV0L+PeC8anm0wJrE6GQMp33/lnEWvkWLZQ1qOUCJGJDU/MMQrI93meaE4okvFWrHU5Q6+2w75lOcSDeZpiq7hRowIzW6BsIiZ2+BntX+0GY0IH45e3BitownyIX5mtpO+sdVrUyqNij6CPkvsstdZaqka1c4VXrOyWRqW6qhCncl8xKAlMvUjiFQRS/6iWYSLaNhgM+4A0Z+bYqvp/0qvvtisQzERqBBv/X8xWPGOqS1GaJsTLQV99g5q7EBQ5KcIze4o0Oai8sDtf2t7JiqGd1e7AosFikPMEn83KZiOo6zYL7ewFRNU4mQUChZVXfEnooAqfJjsqdF9lSFzsFQulKWQyP4j3G31dgQT2aVtU0AHPVbIjxw/eOO2iq5dY7xhLhVA/sbT88BPGo3XQ/vCJm1J1Zkyg4JSwTIAPFkiArLgIcEdx6ooWNQaDAkluJUrQHAtPTsAnXwFLOFyV6cF8Z0wwZLoLdPOymxStBln1Y9fWrwkeUWQCnJQ+QLnA1Eg3IiZHW8Z4vUHqjgR/cs5LumEypGweBYGKkusTGaLzz9kJnaYlMUa9NAGOmLZ7DFHogrvNAQ5KU7NoFHtiQSLq2zRXdUVql2Q4ODBeWZDkOS/9Dr9Ny1jEfd0crCbzQXtHfqCFcFq9Tnf0Mn5Yj8/iQDNP8pTbfKmQC9YFEGEpTyOQJrH3et5ZwJWFRS8JDWbttfTCkI18AA=="} alt="img6" className="w-full h-56 object-cover rounded-xl" />
      </div>

      {/* Key Info Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-10">
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="text-xl font-semibold">🛏 5</p>
          <p className="text-gray-600">Bedrooms</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="text-xl font-semibold">🛁 4</p>
          <p className="text-gray-600">Bathrooms</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="text-xl font-semibold">📐 4,200 sqft</p>
          <p className="text-gray-600">Area</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="text-xl font-semibold">🏷 Penthouse</p>
          <p className="text-gray-600">Type</p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Property Description</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Experience the epitome of luxury living in this modern penthouse villa located in the heart of Beverly Hills. With
          five spacious bedrooms and four elegant bathrooms, this home offers a perfect blend of style and functionality.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Featuring 4,200 sqft of meticulously designed living space, the villa includes a rooftop deck, smart home technology,
          a private pool, and breathtaking city views. Ideal for families or those who love to entertain in style.
        </p>
      </div>

      {/* Contact Button */}
      <Link to={'/contact'}><button className="bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition text-lg">
        Contact Agent
      </button></Link>
    </motion.div>
    <Footer/>
    </div>
  );
};

export default PropertyDetails;

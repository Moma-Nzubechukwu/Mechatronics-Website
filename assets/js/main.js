// constants
window.location.href = '/pages/home.html'
const nav = document.getElementById("navigation");
const hamburgerBtn =document.getElementById("hamburger-btn");

const profileIconHeader = document.getElementById('user-profile-icon')
const popupSection = document.getElementById("popup-section")
const closePopupBtn = document.getElementById("close-pop-up-btn")
const popupContainer = document.getElementById("popup-body")
const notificationIcon = document.getElementById("notification-icon")

const logInForm = (`

     <section class="css-popup-body-login">
          <form action="" method="get" accept-charset="utf-8">
            <h3 class="css-login-header">login</h3>
            <label for="user-name-input" class="css-user-name-input-label">
              <p class="css-input-title">User name</p>
               <input type="text" name="user-name" id="user-name-input-popup" class="css-user-name-input" >
            </label>
             <label for="password-input" class="css-user-pasword_lable" >
               <p class="css-input-title">password</p>
                <input type="password" name="" id="password-input-popup" class="css-pasword-inputs">
             </label>
           
            
            <section class="css-log-in-btn-section">
              <button class="css-ligin-btn" id="log-in-btn-popup" > login</button>
            </section>
            <section class="css-register-or-forgot-password" >
              <div class="css-forgot-password-container">
                forgot password 
              </div>
         
              
            </section>
            
          </form>
          
        </section>`)
const profileSvg = (`
 <svg xmlns="http://www.w3.org/2000/svg" fill="#095700" viewBox="0 0 24 24" stroke="#095700"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path></g></svg>`)
 
 const notificationPopUp = (`
     <section class="css-notification-container">
               <h3 class="css-notification-title">Notifications</h3>
        <section class="css-poup-notification-section">
    
         
         <div class="css-popup-notification-card css-popnot-normal">
           urgent
         </div>
         <div class="css-popup-notification-card css-popnot-urgent">
           urgent
         </div>
         <div class="css-popup-notification-card css-popnot-urgent">
              urgent
            </div>
            <div class="css-popup-notification-card css-popnot-pending">
              urgent
            </div>
         
       </section>
         </section>
 `)
 
 const profileHtmlPopup = (`
    <section class="css-profile-details-body-section">
          <section class="css-profile-details-icon-section">
            <div class="css-profile-icon-container">
               <svg xmlns="http://www.w3.org/2000/svg" fill="#095700" viewBox="0 0 24 24" stroke="#095700"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path></g></svg>
              
              
            </div>
            <div>User name. email</div>
            <button class="css-tohprofile-page-btn">More</button>
          </section>
          <section class="css-profile-more-option-section">
            <div class="css-profile-option" id="log-out-option">
              logout
            </div>
              <div class="css-profile-option">
              setting 
            </div>
              <div class="css-profile-option">
                Dashboard
            </div>
            
          </section>
        </section>
 `)
 const messageS3ction = (`       <section class="css-popup-body-message-section">
         <div class="css-message-status-svg-container"><svg fill="#00e636" width="64px" height="64px" viewBox="0 0 24.00 24.00" id="check-mark-circle-2" xmlns="http://www.w3.org/2000/svg" class="icon line"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path id="primary" d="M20.94,11A8.26,8.26,0,0,1,21,12a9,9,0,1,1-9-9,8.83,8.83,0,0,1,4,1" style="fill: none; stroke: #006921; stroke-linecap: round; stroke-linejoin: round; stroke-width:2.4;"></path><polyline id="primary-2" data-name="primary" points="21 5 12 14 8 10" style="fill: none; stroke: #006921; stroke-linecap: round; stroke-linejoin: round; stroke-width:2.4;"></polyline></g></svg>
           
         </div>
         <div class="css-pop-up-messeage">
           logged in
           
         </div>
       </section>`)
// variables
let isLoggedIn = JSON.parse(localStorage.getItem('is logged in')) || false



// functions

function displayPopUp(){
  
}





//event listeners 
hamburgerBtn.addEventListener('click', ()=>{
  nav.classList.toggle("nav-active");
})
profileIconHeader.addEventListener('click', ()=>{
  console.log(isLoggedIn)
popupContainer.innerHTML = ""
  if (isLoggedIn){
   popupContainer.innerHTML = profileHtmlPopup
  const logoutBtn = document.getElementById("log-out-option")
    logoutBtn.addEventListener('click', ()=>{
      isLoggedIn = false
      localStorage.setItem('is logged in', JSON.stringify(isLoggedIn))
      popupSection.classList.remove("css-popup-container-active")
      
      
    })
  } else {
    popupContainer.innerHTML = logInForm
    const logInBtn = document.getElementById("log-in-btn-popup")
      const userNameInput = document.getElementById("user-name-input-popup")
  const userPaswordInput = document.getElementById("password-input-popup")
    logInBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      //alert(userPaswordInput.value)

  if (userNameInput.value === 'moma' && userPaswordInput.value === '1234'){
    isLoggedIn = true
    alert("logged in")
    console.log(isLoggedIn)
    localStorage.setItem('is logged in', JSON.stringify(isLoggedIn))
    popupContainer.innerHTML = messageS3ction
    
  }
  
})
  
  }
  popupSection.classList.add("css-popup-container-active")
})
notificationIcon.addEventListener('click', ()=>{
  popupContainer.innerHTML = ""
  if (isLoggedIn){
  popupContainer.innerHTML = notificationPopUp
  } else {
    popupContainer.innerHTML = logInForm
  
  }
  popupSection.classList.add("css-popup-container-active")
})

closePopupBtn.addEventListener('click', ()=>{
  popupSection.classList.remove("css-popup-container-active")
  
})







// main
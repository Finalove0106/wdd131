const dishes=[
  {
    id:"jollof",
    name:"Nigerian Jollof Rice",
    category:"rice",region:"Across Nigeria",
    description:"Long-grain rice cooked in a seasoned tomato and pepper base. It is a familiar favourite at parties, family gatherings, and everyday meals.",
    ingredients:"Rice, tomatoes, red peppers, onions, seasoning, and oil.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Nigerian_jollof_rice.jpg?width=700",
    alt:"A serving of Nigerian jollof rice"
  },
  {
    id:"egusi",
    name:"Egusi Soup",
    category:"soup",
    region:"Across Nigeria; many regional styles",
    description:"A hearty soup thickened with ground melon seeds and often prepared with leafy vegetables, fish, meat, and spices.",
    ingredients:"Ground egusi, leafy vegetables, palm oil, pepper, fish or meat.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Egusi_soup_and_Eba.jpg?width=700",
    alt:"Egusi soup served with eba"
  },
  {
    id:"moi-moi",
    name:"Moi Moi",
    category:"staple",
    region:"Across Nigeria",
    description:"A steamed savoury pudding made from blended beans. It is served as a side dish or as part of a larger meal.",
    ingredients:"Beans, peppers, onions, oil, and seasonings.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Moi_moi.jpg?width=700",
    alt:"Nigerian moi moi bean pudding"
  },
  {
    id:"suya",
    name:"Suya",
    category:"snack",
    region:"Northern Nigeria and widely enjoyed nationally",
    description:"Thin slices of meat coated with a spicy ground-peanut seasoning and grilled. It is commonly enjoyed as street food.",
    ingredients:"Beef or chicken, groundnut spice, pepper, onions.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Suya.jpg?width=700",
    alt:"Spiced grilled Nigerian suya"
  },
  {
    id:"puff-puff",
    name:"Puff-Puff",
    category:"snack",
    region:"Across Nigeria",
    description:"Soft, lightly sweet fried dough balls often served at parties, celebrations, and as a street snack.",
    ingredients:"Flour, yeast, sugar, water, and oil.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Puff-puff.jpg?width=700",
    alt:"Golden puff-puff snack"
  },
  {
    id:"pounded-yam",
    name:"Pounded Yam",
    category:"staple",
    region:"Especially common in southern Nigeria",
    description:"A smooth, stretchy swallow traditionally made by pounding cooked yam. It is often paired with vegetable or seed-based soups.",
    ingredients:"Yam and water.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Pounding_yam.jpg?width=700",
    alt:"A serving of pounded yam"
  },
  {
    id:"akara",
    name:"Akara",
    category:"snack",
    region:"Across Nigeria",
    description:"Crisp bean fritters made from seasoned blended beans and fried until golden. They are popular for breakfast and as a snack.",
    ingredients:"Black-eyed peas or beans, onions, pepper, and oil.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Akara.jpg?width=700",
    alt:"Nigerian akara bean fritters"
  },
  {
    id:"ofada",
    name:"Ofada Rice & Sauce",
    category:"rice",
    region:"South West Nigeria",
    description:"Locally grown rice commonly served with a bold pepper sauce. It is associated with Yoruba food traditions and is enjoyed widely.",
    ingredients:"Ofada rice, peppers, onions, palm oil, and assorted protein.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Ofada_rice.jpg?width=700",
    alt:"Ofada rice with pepper sauce"
  }
];
const FAVORITES_KEY="naijaFoodFavorites";
const STORIES_KEY="naijaFoodStories";
function updateFooter()
{
  const year=document.querySelector("#current-year");
  const modified=document.querySelector("#last-modified");
  if(year)year.textContent=`$
    {
    new Date().getFullYear()
    }`;
  if(modified)
  {
    const date=new Date(document.lastModified);
    modified.textContent=Number.isNaN(date.getTime())?"Date unavailable":date.toLocaleDateString();
  }
}
function setupNavigation()
{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector("#primary-nav");
  if(!toggle||!nav)return;
  toggle.addEventListener("click",()=>
    {
      const open=toggle.getAttribute("aria-expanded")==="true";
      toggle.setAttribute("aria-expanded",`$
        {
        !open
        }`);
      nav.classList.toggle("open",!open);
    });
}
function getStoredArray(key)
{
  try
  {
    const value=JSON.parse(localStorage.getItem(key)||"[]");
    return Array.isArray(value)?value:[];
  }
  catch(error)
  {
    return [];
  }
}
function renderDishes(list)
{
  const grid=document.querySelector("#dish-grid");
  const count=document.querySelector("#dish-count");
  const empty=document.querySelector("#empty-message");
  if(!grid)return;const favorites=getStoredArray(FAVORITES_KEY);
  grid.innerHTML=list.map(dish=>
    {
      const saved=favorites.includes(dish.id);
      return `<article class="dish-card"><img src="$
        {
        dish.image
        }
        " alt="$
          {
          dish.alt
          }
          " loading="lazy"><div class="dish-content"><span class="dish-category">$
            {
            dish.category
            }
            </span><h2>$
              {
              dish.name
              }
              </h2><p>$
                {
                dish.description
                }
                </p><p class="dish-meta"><strong>Often associated with:</strong> $
                  {
                  dish.region
                  }
                  </p><p class="dish-meta"><strong>Common ingredients:</strong> $
                    {
                    dish.ingredients
                    }
                    </p><div class="dish-actions"><button class="save-button" type="button" data-favorite="$
                      {
                      dish.id
                      }
                      " aria-pressed="$
                        {
                        saved
                        }
                        ">$
                          {
                          saved?"Saved ✓":"Save favourite"
                          }
                          </button></div></div></article>`;
    }
                         ).join("");
  if(count)count.textContent=`$
    {
    list.length
    }
    $
      {
      list.length===1?"dish":"dishes"
      }
      shown`;
  if(empty)empty.hidden=list.length!==0;
}
function filterDishes()
{
  const search=document.querySelector("#dish-search");
  const category=document.querySelector("#category-filter");
  if(!search||!category)return;const term=search.value.trim().toLowerCase();
  const selected=category.value;
  const filtered=dishes.filter(dish=>
    {
      const matchCategory=selected==="all"||dish.category===selected;const text=`$
        {
        dish.name
        }
        $
          {
          dish.description
          }
          $
            {
            dish.region
            }
            $
              {
              dish.ingredients
              }
              `.toLowerCase();
      return matchCategory&&text.includes(term);
    }
                              );
  renderDishes(filtered);
}
function setupDishCollection()
{
  const grid=document.querySelector("#dish-grid");
  const search=document.querySelector("#dish-search");
  const category=document.querySelector("#category-filter");
  if(!grid||!search||!category)return;search.addEventListener("input",filterDishes);
  category.addEventListener("change",filterDishes);
  grid.addEventListener("click",event=>
    {
      const button=event.target.closest("[data-favorite]");
      if(!button)return;const id=button.dataset.favorite;
      const saved=getStoredArray(FAVORITES_KEY);
      const next=saved.includes(id)?saved.filter(item=>item!==id):[...saved,id];
      localStorage.setItem(FAVORITES_KEY,JSON.stringify(next));
      filterDishes();
    }
                       );
  renderDishes(dishes);
}
function escapeHTML(value)
{
  return String(value).replace(/[&<>"']/g,character=>(
    {
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    }
    [character]));
}
function renderSavedStories()
{
  const list=document.querySelector("#saved-story-list");
  const count=document.querySelector("#saved-story-count");
  if(!list||!count)return;
  const stories=getStoredArray(STORIES_KEY);
  count.textContent=`$
    {
    stories.length
    }
    $
      {
      stories.length===1?"story":"stories"
      }
      saved in this browser.`;
  list.innerHTML=stories.map(story=>`<article class="saved-story"><h3>$
    {
    escapeHTML(story.dishName)
    }
    </h3><p><strong>$
      {
      escapeHTML(story.visitorName)
      }
      </strong> · $
        {
        escapeHTML(story.region)
        }
        · ${escapeHTML(story.storyType)
          }
          </p><p>$
            {
            escapeHTML(story.storyText)
            }
            </p></article>`).join("");
}
function setupStoryForm()
{
  const form=document.querySelector("#story-form");
  const feedback=document.querySelector("#form-feedback");
  if(!form||!feedback)return;
  renderSavedStories();
  form.addEventListener("submit",event=>
    {
      event.preventDefault();
      if(!form.reportValidity())return;
      const data=new FormData(form);
      const storyText=String(data.get("storyText")||"").trim();
      if(storyText.length<20)
      {
        feedback.textContent="Please write at least 20 characters in your story.";
        feedback.classList.add("error");return;
      }
      const story=
      {
        visitorName:String(data.get("visitorName")).trim(),visitorEmail:String(data.get("visitorEmail")).trim(),dishName:String(data.get("dishName")).trim(),region:String(data.get("region")),storyType:String(data.get("storyType")),storyText};
      const saved=getStoredArray(STORIES_KEY);
      saved.unshift(story);
      localStorage.setItem(STORIES_KEY,JSON.stringify(saved.slice(0,10)));
      form.reset();
      feedback.classList.remove("error");
      feedback.textContent=`Thank you, ${story.visitorName}! Your food story has been saved on this device.`;
      renderSavedStories();
    }
                       );
}
document.addEventListener("DOMContentLoaded",()=>
  {
    updateFooter();
    setupNavigation();
    setupDishCollection();
    setupStoryForm();
  }
                         );

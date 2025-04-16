# my three roots

Rails.application.routes.draw do
  root "profile#index"
  get "/about", to: "profile#about"
  get "/portfolio", to: "profile#portfolio"
end

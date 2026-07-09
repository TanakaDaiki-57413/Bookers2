class Tag < ApplicationRecord
  has_many :books, dependent: :nullify

  validates:name ,uniqueness: true
end

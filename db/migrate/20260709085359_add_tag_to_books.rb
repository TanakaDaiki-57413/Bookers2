class AddTagToBooks < ActiveRecord::Migration[8.1]
  def change
    add_reference :books, :tag,  foreign_key: true
  end
end

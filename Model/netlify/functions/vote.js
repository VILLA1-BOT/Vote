const { createClient } = require('@supabase/supabase-js');

exports.handler = async (event) => {
  const supabase = createClient(
    process.env.SUPABASE_URL, 
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  
  try {
    const { modelName } = JSON.parse(event.body);

    // 1. Get the current number of votes for this model
    const { data: m } = await supabase
      .from('models')
      .select('votes')
      .eq('full_name', modelName)
      .single();

    // 2. Update the database with (current votes + 1)
    const { error } = await supabase
      .from('models')
      .update({ votes: (m.votes || 0) + 1 })
      .eq('full_name', modelName);

    if (error) throw error;

    return { 
      statusCode: 200, 
      body: JSON.stringify({ message: "Vote counted for " + modelName }) 
    };
  } catch (err) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: err.message }) 
    };
  }
};
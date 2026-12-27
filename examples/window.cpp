#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    vector<int> a{3,7,1,4,9,2,8,5};
    int k=3;
    int total=accumulate(a.begin(),a.begin()+k,0);
    int best=total;
    for(int i=k;i<int(a.size());++i){
        total+=a[i]-a[i-k];
        best=max(total,best);
    }
    cout << best;
}
